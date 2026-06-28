import React, { useEffect, useRef, useState } from 'react'
import Quagga from 'quagga2'
import { BARCODE_CONFIG } from '../constants'
import '../styles/BarcodeScanner.css'

const BarcodeScanner = ({ onScan, onError, active = true }) => {
  const scannerRef = useRef(null)
  const [scanning, setScanning] = useState(false)
  const [scannedValue, setScannedValue] = useState('')

  useEffect(() => {
    if (!active || !scannerRef.current) return

    const initScanner = async () => {
      try {
        await Quagga.init(
          {
            inputStream: {
              name: 'Live',
              type: 'LiveStream',
              target: scannerRef.current,
              constraints: {
                facingMode: 'environment'
              }
            },
            decoder: {
              readers: BARCODE_CONFIG.readers
            },
            locator: {
              halfSample: true
            },
            numOfWorkers: 2,
            frequency: BARCODE_CONFIG.fps
          },
          (err) => {
            if (err) {
              console.error('Quagga initialization error:', err)
              onError?.(err)
            }
          }
        )

        Quagga.onDetected(handleScan)
        Quagga.start()
        setScanning(true)
      } catch (err) {
        console.error('Failed to initialize barcode scanner:', err)
        onError?.(err)
      }
    }

    initScanner()

    return () => {
      try {
        Quagga.stop()
        Quagga.offDetected(handleScan)
        setScanning(false)
      } catch (err) {
        console.error('Error stopping scanner:', err)
      }
    }
  }, [active, onError])

  const handleScan = (result) => {
    if (result.codeResult.code) {
      const code = result.codeResult.code
      setScannedValue(code)
      onScan?.(code)
    }
  }

  const resetScanner = () => {
    setScannedValue('')
  }

  return (
    <div className="barcode-scanner">
      {scanning && (
        <div ref={scannerRef} className="scanner-container">
          <div className="scanner-overlay">
            <div className="scanner-frame"></div>
          </div>
        </div>
      )}
      {scannedValue && (
        <div className="scanned-result">
          <p>Scanned: <strong>{scannedValue}</strong></p>
          <button onClick={resetScanner} className="btn btn-secondary">Scan Again</button>
        </div>
      )}
    </div>
  )
}

export default BarcodeScanner
