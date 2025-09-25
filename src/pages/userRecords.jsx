import React from 'react'
import { useNavigate } from 'react-router-dom'

const UserRecords = () => {
  const navigate = useNavigate()

  return (
    <div className='min-h-screen p-8 bg-gray-100'>
      <h2 className='text-2xl font-semibold mb-6 text-center'>
        Your Health Records
      </h2>
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl mx-auto'>
        <div
          onClick={() => navigate('/user/prescriptions')}
          className='cursor-pointer p-6 bg-white shadow rounded-lg hover:shadow-md transition duration-300 border border-gray-200'
        >
          <h3 className='text-lg font-bold mb-2'>📜 View Prescriptions</h3>
          <p className='text-gray-600'>
            Check all your doctor-issued prescriptions here.
          </p>
        </div>
        <div
          onClick={() => navigate('/user/lab-reports')}
          className='cursor-pointer p-6 bg-white shadow rounded-lg hover:shadow-md transition duration-300 border border-gray-200'
        >
          <h3 className='text-lg font-bold mb-2'>🧪 View Lab Reports</h3>
          <p className='text-gray-600'>
            Access and download your lab reports securely.
          </p>
        </div>
      </div>
    </div>
  )
}

export default UserRecords
