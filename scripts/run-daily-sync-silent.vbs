Set sh = CreateObject("WScript.Shell")
cmd = "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File ""c:\AIproject\Sample\pc-craft\scripts\daily-sync-and-push.ps1"""
sh.Run cmd, 0, False
