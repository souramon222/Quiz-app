import React, { useState } from 'react'
import { Data } from '../assets/Data';
import axios from 'axios';
import { useEffect } from 'react';

const Quiz = () => {
  
  //variable and the setter functions  

  const [index,setIndex] = useState(0);                           //for the index
  const [question,setQuestion] = useState(Data[index]);           //for the questions  
  const [selectedOption,setSelectedOption] = useState(null);      //for the option which are selected by user  
  const [iscorrect,setIscorrect] = useState(null);                //for check the correctness  
  const [lock,setLock] = useState(false);                         //for lock the answer  
  const [showanswer,setShowanswer] = useState(false);             //for showing correct answer after selecting wrong  
  const [score,setScore] = useState(0);                           //for showing the score  
  const [result,setResult] = useState(false);                     //for showing the result section  

    useEffect(() => {
    if (result) {
    axios.post('http://localhost:3001/submit-score', {
      score : score,
      total : Data.length
    })
    .then(res => console.log(res.data))
    .catch(err => console.error("Score submission error:", err));
    }
    }, [result, score,]);


  //functions to check the answers correct or incorrect

  const checkAns =(optionNumber) =>{
    if (lock === false) {
      setSelectedOption(optionNumber);
      setShowanswer(true);
      setIscorrect(optionNumber === question.ans);
      setLock(true);
      if (optionNumber===question.ans) {
      setScore(prev=>prev+1); 
      }}}
  
  //function for highlighting correct and incorrect option    
  function getColor(optionNumber) {
    if (selectedOption === optionNumber && iscorrect) 
        return 'bg-green-200  border-green-400';
    else if (selectedOption === optionNumber && !iscorrect) 
        return 'bg-red-200  border-red-400';
    else if (showanswer && question.ans === optionNumber && selectedOption !== optionNumber) 
        return 'bg-green-200  border-green-400';
    else 
        return '';
    }

    //function for the next button

    const next = () => {
        if (lock===true) {
        if (index === Data.length -1) {
            setResult(true);
            return 0;
        }
        if (index < Data.length - 1) {
        const nextIndex = index + 1;
        setIndex(nextIndex);
        setQuestion(Data[nextIndex]);
        setSelectedOption(null);
        setIscorrect(null);
        setLock(false);
        setShowanswer(false);
        }}}
    
    //function for the reset button

    const handleReset = ()=>{
      setIndex(0);
      setQuestion(Data[0]);
      setScore(0);
      setLock(false);
      setResult(false);
      setShowanswer(false);
      setSelectedOption(null);
      setIscorrect(null);
    }

  return (
    <div className='bg-white p-8 space-y-5 rounded'>
        <h1 className='text-3xl font-semibold'>QUIZS <span className='text-fuchsia-700'>Master</span></h1>
        <hr className='bg-gray-400 h-[2px]'/>
        {result?<></>:  //if triggered provide nothing otherwise show the under section
        <>
        <h1 className='text-lg'>{index+1}. {question.question}</h1>
        {/* <ul className='space-y-4 '>
          <li onClick={() => checkAns(1)} className={`border-2 p-2 border-gray-400 rounded hover:border-violet-600 cursor-pointer ${getColor(1)}`}>{question.option1}</li>
          <li onClick={() => checkAns(2)} className={`border-2 p-2 border-gray-400 rounded hover:border-violet-600 cursor-pointer ${getColor(2)}`}>{question.option2}</li>
          <li onClick={() => checkAns(3)} className={`border-2 p-2 border-gray-400 rounded hover:border-violet-600 cursor-pointer ${getColor(3)}`}>{question.option3}</li>
          <li onClick={() => checkAns(4)} className={`border-2 p-2 border-gray-400 rounded hover:border-violet-600 cursor-pointer ${getColor(4)}`}>{question.option4}</li>
        </ul> */}
        <ul className={`space-y-4 ${lock ? 'pointer-events-none' : ''}`}>
            {[1, 2, 3, 4].map((num) => (
            <li key={num} onClick={() => checkAns(num)} className={`transition-all duration-100 border-2 p-2 border-gray-400 rounded hover:border-violet-600 cursor-pointer ${getColor(num)}`}>{question[`option${num}`]}</li>
            ))}
        </ul>

        <div className='flex flex-col items-center '>
          <button onClick={next} disabled={!lock} className='  bg-fuchsia-700 hover:bg-fuchsia-800 rounded-sm px-12 text-white text-lg p-1 disabled:bg-slate-400'>Next</button>
          <h1 className='text-xs mt-1'>{index+1} of {Data.length} question </h1>
        </div>
        </>}
        {result ?    //if triggered provide result ection otherwise show nothing
        <>
        <div className='flex flex-col justify-centerb items-center space-y-6'>
        <h2 className='font-medium'>You scored: {score} out of {Data.length}</h2>
        <button onClick={handleReset} className=' bg-violet-900 hover:bg-violet-700 rounded-sm px-12 text-white text-lg p-1'>Start Again</button>
        </div>
        </>
        :<></>}
        
    </div>
  )
}

export default Quiz