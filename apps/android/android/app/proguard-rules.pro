# Keep Creelbox Capacitor plugins, Chaquopy bridges, and progress callbacks under R8
-keep class com.creelbox.app.** { *; }
-keep class com.chaquo.python.** { *; }
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod
