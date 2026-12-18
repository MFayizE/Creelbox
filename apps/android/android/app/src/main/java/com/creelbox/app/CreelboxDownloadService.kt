package com.creelbox.app

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat

/**
 * Android dataSync Foreground Service keeping active downloads alive while backgrounded,
 * showing live progress in the notification shade, and handling Android 15+ onTimeout cleanly.
 */
class CreelboxDownloadService : Service() {

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        ensureChannels(this)
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        when (intent?.action) {
            ACTION_STOP -> {
                isRunning = false
                stopForeground(STOP_FOREGROUND_REMOVE)
                stopSelf()
                return START_NOT_STICKY
            }
            else -> {
                isRunning = true
                val title = intent?.getStringExtra(EXTRA_TITLE) ?: "Downloading"
                val detail = intent?.getStringExtra(EXTRA_DETAIL) ?: "Preparing transfer…"
                val percent = intent?.getIntExtra(EXTRA_PERCENT, 0) ?: 0
                val indeterminate = intent?.getBooleanExtra(EXTRA_INDETERMINATE, false) ?: false

                val notification = buildProgressNotification(this, title, detail, percent, indeterminate)
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    startForeground(
                        NOTIF_ID_PROGRESS,
                        notification,
                        ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC
                    )
                } else {
                    startForeground(NOTIF_ID_PROGRESS, notification)
                }
            }
        }
        return START_NOT_STICKY
    }

    override fun onTimeout(startId: Int, fgsType: Int) {
        onTimeoutHandler?.invoke()
        val manager = getSystemService(NotificationManager::class.java)
        val openIntent = PendingIntent.getActivity(
            this,
            0,
            Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val alert = NotificationCompat.Builder(this, CHANNEL_ALERTS)
            .setSmallIcon(R.drawable.ic_stat_creelbox)
            .setContentTitle("Background time limit reached")
            .setContentText("Android paused background downloads after 6 hours. Tap to resume.")
            .setContentIntent(openIntent)
            .setAutoCancel(true)
            .build()
        manager?.notify(NOTIF_ID_ALERT, alert)
        stopForeground(STOP_FOREGROUND_REMOVE)
        stopSelf(startId)
    }

    override fun onDestroy() {
        isRunning = false
        super.onDestroy()
    }

    companion object {
        const val CHANNEL_PROGRESS = "creelbox_downloads"
        const val CHANNEL_ALERTS = "creelbox_alerts"
        private const val NOTIF_ID_PROGRESS = 4101
        private const val NOTIF_ID_ALERT = 4102
        private const val NOTIF_ID_DONE = 4103
        private const val NOTIF_THROTTLE_MS = 500L

        private const val ACTION_UPDATE = "com.creelbox.app.action.UPDATE_PROGRESS"
        private const val ACTION_STOP = "com.creelbox.app.action.STOP_DOWNLOAD_SERVICE"
        private const val EXTRA_TITLE = "title"
        private const val EXTRA_DETAIL = "detail"
        private const val EXTRA_PERCENT = "percent"
        private const val EXTRA_INDETERMINATE = "indeterminate"

        @Volatile
        private var isRunning = false

        @Volatile
        private var lastNotifyMs = 0L

        @Volatile
        var onTimeoutHandler: (() -> Unit)? = null

        private fun buildProgressNotification(
            context: Context,
            title: String,
            detail: String,
            percent: Int,
            indeterminate: Boolean
        ): Notification {
            val openIntent = PendingIntent.getActivity(
                context,
                0,
                Intent(context, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            return NotificationCompat.Builder(context, CHANNEL_PROGRESS)
                .setSmallIcon(R.drawable.ic_stat_creelbox)
                .setContentTitle(title)
                .setContentText(detail)
                .setContentIntent(openIntent)
                .setOngoing(true)
                .setOnlyAlertOnce(true)
                .setSilent(true)
                .setProgress(100, percent.coerceIn(0, 100), indeterminate)
                .build()
        }

        fun ensureChannels(context: Context) {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return
            val manager = context.getSystemService(NotificationManager::class.java) ?: return
            val progressChannel = NotificationChannel(
                CHANNEL_PROGRESS,
                "Active downloads",
                NotificationManager.IMPORTANCE_LOW
            ).apply {
                description = "Shows live download progress while Creelbox runs in the background."
                setShowBadge(false)
            }
            val alertChannel = NotificationChannel(
                CHANNEL_ALERTS,
                "Download alerts",
                NotificationManager.IMPORTANCE_DEFAULT
            ).apply {
                description = "Notifies when downloads finish or pause."
            }
            manager.createNotificationChannel(progressChannel)
            manager.createNotificationChannel(alertChannel)
        }

        fun startOrUpdate(
            context: Context,
            title: String,
            detail: String,
            percent: Int,
            indeterminate: Boolean = false
        ) {
            try {
                val now = System.currentTimeMillis()
                if (isRunning) {
                    if (!indeterminate && now - lastNotifyMs < NOTIF_THROTTLE_MS) return
                    lastNotifyMs = now
                    val manager = context.getSystemService(NotificationManager::class.java) ?: return
                    manager.notify(
                        NOTIF_ID_PROGRESS,
                        buildProgressNotification(context, title, detail, percent, indeterminate)
                    )
                    return
                }
                lastNotifyMs = now
                ensureChannels(context)
                val intent = Intent(context, CreelboxDownloadService::class.java).apply {
                    action = ACTION_UPDATE
                    putExtra(EXTRA_TITLE, title)
                    putExtra(EXTRA_DETAIL, detail)
                    putExtra(EXTRA_PERCENT, percent)
                    putExtra(EXTRA_INDETERMINATE, indeterminate)
                }
                ContextCompat.startForegroundService(context, intent)
            } catch (_: Exception) {
                // Gracefully skip if OS restricts background FGS start
            }
        }

        fun stop(context: Context) {
            try {
                val intent = Intent(context, CreelboxDownloadService::class.java).apply {
                    action = ACTION_STOP
                }
                context.startService(intent)
            } catch (_: Exception) {
            }
        }

        fun notifyFinished(context: Context, title: String, savedPath: String) {
            try {
                ensureChannels(context)
                val manager = context.getSystemService(NotificationManager::class.java) ?: return
                val openIntent = PendingIntent.getActivity(
                    context,
                    1,
                    Intent(context, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP),
                    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
                )
                val notif = NotificationCompat.Builder(context, CHANNEL_ALERTS)
                    .setSmallIcon(R.drawable.ic_stat_creelbox)
                    .setContentTitle("Saved: $title")
                    .setContentText(savedPath)
                    .setContentIntent(openIntent)
                    .setAutoCancel(true)
                    .build()
                manager.notify(NOTIF_ID_DONE, notif)
            } catch (_: Exception) {
            }
        }
    }
}
