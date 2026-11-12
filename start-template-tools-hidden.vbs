Set shell = CreateObject("WScript.Shell")
shell.CurrentDirectory = "D:\shared\template-tools"
shell.Run "cmd.exe /c ""D:\shared\template-tools\start-template-tools.bat""", 0, False
