' Launcher silenzioso per CineTorino: verifica se il server sulla porta 4173 e' attivo, altrimenti lo avvia, e apre l'app.
Set WshShell = CreateObject("WScript.Shell")
Set http = CreateObject("MSXML2.ServerXMLHTTP.6.0")

url = "http://localhost:4173/api/palinsesto"
serverRunning = False

On Error Resume Next
http.open "GET", url, False
http.setTimeouts 1000, 1000, 1000, 1000
http.send
If Err.Number = 0 And http.status = 200 Then
    serverRunning = True
End If
On Error GoTo 0

If Not serverRunning Then
    WshShell.CurrentDirectory = "C:\Users\edoar\github\torino-cinema"
    WshShell.Run "cmd /c node server.mjs", 0, False
    WScript.Sleep 1500
End If

' Apre l'applicazione in modalita' App (Edge/Chrome) o nel browser predefinito
On Error Resume Next
WshShell.Run "msedge.exe --app=http://localhost:4173", 1, False
If Err.Number <> 0 Then
    WshShell.Run "http://localhost:4173", 1, False
End If
On Error GoTo 0
