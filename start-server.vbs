Set WshShell = CreateObject("WScript.Shell")
WshShell.CurrentDirectory = "C:\cygwin64\home\sulej\projects\recovery-ecosystem"
WshShell.Run "cmd /c npx vite --port 3008", 0, False
