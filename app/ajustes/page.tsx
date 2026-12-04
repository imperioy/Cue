'use client'

import { useState, useRef } from 'react'
import { Download, Upload, Moon, Globe, Heart, CheckCircle2, AlertCircle, HardDrive, ArrowLeft } from 'lucide-react'
import { useBooks, Language, MediaItem, formatHttpsUrl, sanitizeRating } from '../context/BookContext'
import Link from 'next/link'

export default function Ajustes() {
  const { media, setMedia, theme, toggleTheme, language, changeLanguage, t } = useBooks()
  const [status, setStatus] = useState({ type: '', msg: '' })
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const dict = t.settings

  // 1. Exportar JSON de la base de datos de Cue
  const handleExport = () => {
    try {
      const localData = typeof window !== 'undefined' ? localStorage.getItem('Cue-data') : null
      const itemsToExport: MediaItem[] = localData ? JSON.parse(localData) : media

      const exportData = {
        app: 'Cue',
        version: '1.0.0',
        media: itemsToExport,
        exportDate: new Date().toISOString()
      }
      
      const dataStr = JSON.stringify(exportData, null, 2)
      const blob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `Cue-backup-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
      
      setStatus({ type: 'success', msg: dict.successExport })
      setTimeout(() => setStatus({ type: '', msg: '' }), 3000)
    } catch (error) {
      console.error(error)
      setStatus({ type: 'error', msg: dict.errorExport })
    }
  }

  // 2. Importar JSON optimizado para Web y Android WebView
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string
        if (!text) throw new Error('Archivo vacío')

        const importedData = JSON.parse(text)
        let rawList: any[] = []

        if (Array.isArray(importedData)) {
          rawList = importedData
        } else if (importedData && typeof importedData === 'object') {
          rawList = importedData.media || importedData.items || importedData.books || []
        }

        if (!Array.isArray(rawList) || rawList.length === 0) {
          throw new Error('No se encontraron títulos válidos en el archivo')
        }

        // Sanitizar y mapear al modelo estricto de Cue
        const sanitizedItems: MediaItem[] = rawList.map((item: any, idx: number) => {
          const id = item.id ? String(item.id) : (Date.now() + idx).toString()
          const titulo = item.titulo || item.title || 'Sin título'
          const tipo: 'pelicula' | 'serie' =
            item.tipo === 'serie' || item.format === 'serie' ? 'serie' : 'pelicula'
          const portadaRaw = item.portada || item.thumbnail || item.coverUrl || ''
          const portada = formatHttpsUrl(portadaRaw)
          const estado: 'pendiente' | 'viendo' | 'vista' =
            item.estado === 'viendo' || item.estado === 'pendiente' || item.estado === 'vista'
              ? item.estado
              : item.status === 'pendiente'
              ? 'pendiente'
              : 'vista'
          const valoracion = sanitizeRating(
            item.valoracion !== undefined ? item.valoracion : item.rating
          )
          const categoria = item.categoria || undefined
          const anio = item.anio ? String(item.anio) : undefined
          const notas = item.notas || item.comment || ''
          const fechaAgregado =
            item.fechaAgregado || item.startDate || new Date().toISOString().split('T')[0]

          const modoValoracion: 'general' | 'temporadas' | undefined =
            tipo === 'serie' && item.modoValoracion === 'temporadas' ? 'temporadas' : 'general'

          const temporadasDetalle =
            tipo === 'serie' && Array.isArray(item.temporadasDetalle)
              ? item.temporadasDetalle.map((td: any, tIdx: number) => ({
                  temporada: Number(td.temporada) || tIdx + 1,
                  valoracion: sanitizeRating(td.valoracion),
                  notas: td.notas ? String(td.notas) : undefined
                }))
              : undefined

          const temporadaActual =
            tipo === 'serie' && estado === 'viendo' ? Number(item.temporadaActual) || 1 : undefined
          const episodioActual =
            tipo === 'serie' && estado === 'viendo' ? Number(item.episodioActual) || 1 : undefined

          return {
            id,
            titulo,
            tipo,
            portada,
            anio,
            categoria,
            estado,
            valoracion,
            modoValoracion,
            temporadasDetalle,
            temporadaActual,
            episodioActual,
            notas,
            fechaAgregado
          }
        })

        // 1. Guardar en localStorage de Cue
        localStorage.setItem('Cue-data', JSON.stringify(sanitizedItems))

        // 2. Actualizar el estado de React INMEDIATAMENTE
        setMedia(sanitizedItems)

        setStatus({ type: 'success', msg: dict.successImport })

        // 3. Mantener el timeout de 2000ms para asegurar la persistencia en WebView de Android
        setTimeout(() => {
          window.location.reload()
        }, 2000)
      } catch (error) {
        console.error(error)
        setStatus({ type: 'error', msg: dict.errorImport })
        setTimeout(() => setStatus({ type: '', msg: '' }), 4000)
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = ''
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-12 dark:text-gray-100 transition-colors">
      
      <div className="flex items-center gap-4 mb-2">
        <Link
          href="/"
          className="p-2.5 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 text-gray-700 dark:text-gray-200 rounded-xl hover:bg-gray-50 dark:hover:bg-neutral-800 transition shadow-sm flex items-center justify-center"
        >
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{dict.title}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{dict.subtitle}</p>
        </div>
      </div>

      {status.msg && (
        <div
          className={`p-4 rounded-xl flex items-center gap-3 text-sm font-medium ${
            status.type === 'success'
              ? 'bg-green-50 text-green-700 border border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800/50'
              : 'bg-red-50 text-red-700 border border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800/50'
          }`}
        >
          {status.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          {status.msg}
        </div>
      )}

      <section className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-800 overflow-hidden transition-colors">
        <div className="px-5 py-4 border-b border-gray-100 dark:border-neutral-800 flex items-center gap-2 bg-gray-50/50 dark:bg-neutral-900/50">
          <HardDrive size={18} className="text-indigo-600 dark:text-indigo-400" />
          <h3 className="font-semibold text-gray-800 dark:text-gray-100">{dict.dataSync}</h3>
        </div>
        <div className="p-5 space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{dict.dataSyncDesc}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleExport}
              className="flex-1 flex items-center justify-center gap-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 border border-indigo-200 dark:border-indigo-800/50 p-3 rounded-xl transition font-medium"
            >
              <Download size={20} /> {dict.exportJson}
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-neutral-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-neutral-700 border border-gray-300 dark:border-neutral-700 p-3 rounded-xl transition font-medium"
            >
              <Upload size={20} /> {dict.importJson}
            </button>
            <input type="file" accept=".json" ref={fileInputRef} onChange={handleImport} className="hidden" />
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-800 overflow-hidden transition-colors">
        <div className="px-5 py-4 border-b border-gray-100 dark:border-neutral-800 flex items-center gap-2 bg-gray-50/50 dark:bg-neutral-900/50">
          <Moon size={18} className="text-purple-600 dark:text-purple-400" />
          <h3 className="font-semibold text-gray-800 dark:text-gray-100">{dict.personalization}</h3>
        </div>
        <div className="p-0">
          <div className="flex items-center justify-between p-5 border-b border-gray-50 dark:border-neutral-800">
            <div>
              <p className="font-medium text-gray-800 dark:text-gray-200">{dict.darkMode}</p>
            </div>
            <button
              onClick={toggleTheme}
              className={`w-12 h-6 rounded-full relative transition-colors ${
                theme === 'dark' ? 'bg-purple-600' : 'bg-gray-300'
              }`}
            >
              <div
                className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${
                  theme === 'dark' ? 'translate-x-7' : 'translate-x-1'
                }`}
              ></div>
            </button>
          </div>
          <div className="flex items-center justify-between p-5">
            <div className="flex items-center gap-3">
              <Globe size={20} className="text-gray-400 dark:text-neutral-500" />
              <div>
                <p className="font-medium text-gray-800 dark:text-gray-200">{dict.language}</p>
              </div>
            </div>
            <select 
              value={language}
              onChange={(e) => changeLanguage(e.target.value as Language)}
              className="border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm font-medium text-gray-600 dark:text-gray-200 py-2 px-3 rounded-lg outline-none cursor-pointer focus:ring-2 focus:ring-indigo-500"
            >
              <option value="es">Español</option>
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="pt">Português</option>
              <option value="de">Deutsch</option>
              <option value="it">Italiano</option>
            </select>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 dark:from-indigo-900 dark:to-purple-950 rounded-2xl shadow-md overflow-hidden text-white p-6 text-center transition-colors">
        <Heart size={32} className="mx-auto mb-3 text-pink-300" />
        <h3 className="font-bold text-lg mb-2">{dict.supportTitle}</h3>
        <p className="text-sm text-indigo-100 mb-5 max-w-md mx-auto">{dict.supportDesc}</p>
        <a
          href="https://ko-fi.com/imperioy"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-white text-indigo-700 font-bold px-6 py-3 rounded-xl hover:bg-gray-50 transition shadow-sm w-full sm:w-auto"
        >
          <Heart size={18} className="fill-indigo-700" /> {dict.donateBtn}
        </a>
      </section>
      
      <div className="text-center text-xs text-gray-400 pt-4 pb-8">Cue v1.0.0</div>
    </div>
  )
}
