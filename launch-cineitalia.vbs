' Launcher silenzioso per CineItalia: avvia il server se necessario e apre l'app tramite launch-cineitalia.ps1.
Set WshShell = CreateObject("WScript.Shell")
WshShell.Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File ""C:\Users\edoar\github\torino-cinema\launch-cineitalia.ps1""", 0, False
