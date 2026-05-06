'use client'

import { useCallback, useRef } from 'react'

export function useWebWorker() {
  const workerRef = useRef<Worker | null>(null)

  const runWorker = useCallback(<T, R>(workerPath: string, data: T): Promise<R> => {
    return new Promise((resolve, reject) => {
      if (workerRef.current) {
        workerRef.current.terminate()
      }

      const worker = new Worker(new URL(workerPath, import.meta.url))
      workerRef.current = worker

      worker.onmessage = (e: MessageEvent) => {
        if (e.data.success) {
          resolve(e.data.data)
        } else {
          reject(new Error(e.data.error))
        }
        worker.terminate()
        workerRef.current = null
      }

      worker.onerror = (error) => {
        reject(error)
        worker.terminate()
        workerRef.current = null
      }

      worker.postMessage(data)
    })
  }, [])

  const terminateWorker = useCallback(() => {
    if (workerRef.current) {
      workerRef.current.terminate()
      workerRef.current = null
    }
  }, [])

  return {
    runWorker,
    terminateWorker,
  }
}