' Launcher silenzioso per CineItalia: avvia il server se necessario e apre l'app tramite launch-cineitalia.ps1.
Set fso = CreateObject("Scripting.FileSystemObject")
scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
Set WshShell = CreateObject("WScript.Shell")
WshShell.Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File """ & scriptDir & "\launch-cineitalia.ps1""", 0, False
