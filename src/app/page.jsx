import React from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

function page() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header/>
      <main className="flex-1">
        <h1>Teste!</h1>
      </main>
      <Footer/>
    </div>
  )
}

export default page
