/** The parts of Chrome's extension API the extension uses. */
declare namespace chrome {
  namespace runtime {
    const id: string
  }
  namespace storage {
    const local: {
      get(key: string): Promise<Record<string, unknown>>
      set(items: Record<string, unknown>): Promise<void>
    }
    const onChanged: {
      addListener(listener: ChangeListener): void
      removeListener(listener: ChangeListener): void
    }
    type ChangeListener = (changes: Record<string, { newValue?: unknown }>, area: string) => void
  }
  /** Chrome 151+: https://developer.chrome.com/docs/extensions/reference/api/mimeHandler */
  namespace mimeHandler {
    interface StreamInfo {
      /** The PDF's address, including its #fragment. For display only: it may not load twice. */
      originalUrl: string
      /** Can be fetched exactly once. */
      streamUrl: string
      responseHeaders: Record<string, string>
    }
    interface MimeHandlerOptions {
      enabled?: boolean | null
    }
    function getStreamInfo(): Promise<StreamInfo>
    /** Hands the PDF back to Chrome's own reader and closes this page. */
    function abortAndFallbackToNativeHandler(): Promise<void>
    function getMimeHandlerOptions(mimeType: string): Promise<MimeHandlerOptions>
    function setMimeHandlerOptions(mimeType: string, options: MimeHandlerOptions): Promise<void>
  }
  namespace downloads {
    interface DownloadItem {
      id: number
      url: string
    }
    const onCreated: { addListener(listener: (item: DownloadItem) => void): void }
    function cancel(id: number): Promise<void>
    function erase(query: { id: number }): Promise<number[]>
    function download(options: { url: string; filename: string }): Promise<number>
  }
}
