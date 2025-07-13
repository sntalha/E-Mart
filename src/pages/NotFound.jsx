import React from 'react'
import { PageLayout } from '../components/PageLayout'
import { useNavigate } from 'react-router-dom'
import { PrimaryButton } from '../components/PrimaryButton'

const NotFound = () => {
  const navigate = useNavigate()
  return (
    <PageLayout>
      <div className='d-flex flex-column align-items-center justify-content-center vh-100'>
        <div className='fs-1 fw-bold'>404 Not Found!</div>
        <p>Your visited page not found. You may go home page.</p>
        <div className='mt-2'>
          <PrimaryButton onClick={() => navigate('/')}>Back To Homepage</PrimaryButton>
        </div>
      </div>
    </PageLayout>
  )
}

export default NotFound
