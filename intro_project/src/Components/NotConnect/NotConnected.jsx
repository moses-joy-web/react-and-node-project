import React from 'react'
import { WifiOff } from 'lucide-react'
const NotConnected = () => {
  return (
    <div>
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white dark:bg-gray-800 w-[90%] max-w-md m-auto rounded-lg p-6 shadow-xl">
        <div className="flex flex-col items-center space-y-4">
          <div className="rounded-full bg-red-100 p-3 dark:bg-red-900/20">
            <WifiOff className="h-6 w-6 text-red-600 dark:text-red-400" />
          </div>
          <h2 className="text-2xl font-semibold">No Internet Connection</h2>
          <p className="text-center text-gray-600 dark:text-gray-300">
            Please check your internet connection and try again.
          </p>
          <button 
            className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
    </div>
  )
}

export default NotConnected