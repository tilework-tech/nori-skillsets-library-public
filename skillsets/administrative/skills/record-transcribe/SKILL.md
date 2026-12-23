---
name: record-transcribe
description: Use this skill to get verbal feedback or input from me.
---

<required>
CRITICAL: Add the following steps to your task tracker: TaskCreate (claude), update_plan (codex), etc.

- Announce that you are checking dependencies.
<system-note> Dependencies are sox for recording and whisper.cpp for transcription. </system-note>
- Check if the deps need to be installed.
  - If I do, install dependencies: sox, python, and whisper.cpp.
  - For sox, just use brew / apt.
  - For whisper, use the openai-whisper python library. (Check if the right python is installed for openai-whisper to work.) Install in a venv in ~/agent-recording-venv/.
- Confirm that sox works.
  - On macOS, make sure that there are microphone permissions.
- Confirm that openai-whisper works.
- Ask me if I am ready to start recording and if I want to save the recording to a specific folder. Default to ~/agent-recording/. <required> Tell me that if I say yes, the recording will start immediately, and that I should stop the recording by messaging the agent. </required>
- When confirmed, record by running sox in the background, saving in the following file format: <description-based-on-ask>-<date>.wav

For example:
```
Bash({
  command: "nohup sox -d ~/agent-recording/voice-input-
2026-04-30-104300.wav > /tmp/sox-recording.log 2>&1 < /
dev/null & echo $!",
  description: "Start sox recording detached; print PID",
  timeout: 5000
})
```

<required> You must do this in the background. </required>

- Every 60s, poll to make sure sox is still recording. Do not do this in the background. Do it in the foreground with a bash sleep, do not use /schedule or /background.
  - If sox stops for any reason besides me requesting it to stop, open a webbrowser with the text: "WARNING: RECORDING STOPPED"
- When finished recording, transcribe by passing that file to openai-whisper.
</required>
