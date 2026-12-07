; Tauri's installer makes the app the default for the file types it declares, for anyone who hasn't
; picked a default themselves. Paperwork should only be offered under "Open with", so these hooks put
; the previous default back and list the app there instead. "Paperwork.PDF" is the association's
; name in tauri.conf.json.

!macro NSIS_HOOK_POSTINSTALL
  ReadRegStr $R0 SHCTX "Software\Classes\.pdf" "Paperwork.PDF_backup"
  ${If} $R0 == ""
    DeleteRegValue SHCTX "Software\Classes\.pdf" ""
  ${Else}
    WriteRegStr SHCTX "Software\Classes\.pdf" "" "$R0"
  ${EndIf}
  WriteRegStr SHCTX "Software\Classes\.pdf\OpenWithProgids" "Paperwork.PDF" ""
  WriteRegStr SHCTX "Software\Classes\Paperwork.PDF\Application" "ApplicationName" "${PRODUCTNAME}"
  !insertmacro UPDATEFILEASSOC
!macroend

; The uninstaller restores the default saved at install time. Save today's, so that a default chosen
; since then survives.
!macro NSIS_HOOK_PREUNINSTALL
  ReadRegStr $R0 SHCTX "Software\Classes\.pdf" ""
  WriteRegStr SHCTX "Software\Classes\.pdf" "Paperwork.PDF_backup" "$R0"
!macroend

!macro NSIS_HOOK_POSTUNINSTALL
  DeleteRegValue SHCTX "Software\Classes\.pdf\OpenWithProgids" "Paperwork.PDF"
  DeleteRegValue SHCTX "Software\Classes\.pdf" "Paperwork.PDF_backup"
  ; An empty per-user default would hide the system's.
  ReadRegStr $R0 SHCTX "Software\Classes\.pdf" ""
  ${If} $R0 == ""
    DeleteRegValue SHCTX "Software\Classes\.pdf" ""
  ${EndIf}
!macroend
