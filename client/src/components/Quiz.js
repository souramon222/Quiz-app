import React from 'react'
import { Link } from 'react-router-dom'

const Quiz = () => {
  return (
    <div className='space-y-10'>
        <h1 className='text-center text-5xl font-bold my-6 text-white'>QUIZ MASTER</h1>
        <div className="max-w-2xl mx-auto text-center bg-slate-200 p-10 rounded-md shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Welcome to QuizMaster!</h2>
            <p className="text-gray-600 mb-6">
                Test your knowledge. Learn as you play. Challenge yourself today!
            </p>
            <ul className="text-left text-gray-700 space-y-2">
                <li>✅ Multiple categories like Science, History, Tech, and more</li>
                <li>✅ Instant feedback on answers</li>
                <li>✅ Track your score and improve over time</li>
                <li>✅ Mobile-friendly and lightning fast</li>
            </ul>
        </div>
        <div className="text-center mt-8">
            <p className="text-lg font-medium mb-4 text-white">Ready to begin?</p>
            <Link to={'/quiz'}><button className="bg-green-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-700 transition">
                Start Quiz Now
            </button></Link>
        </div>

    </div>  
  )
}

export default Quiz