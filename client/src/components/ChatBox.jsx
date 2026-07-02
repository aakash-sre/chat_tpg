import  { useEffect, useRef, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { assets } from '../assets/assets';
import Message from './Message';


const ChatBox = () => {

  const containerRef = useRef(null)

  const {selectedChats, theme} = useAppContext();

  const [messages , setMessages] = useState([]);
  const [loading , SetLoading ] = useState(false);

  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState('text');

  const [isPublished, SetIsPublished] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault(); 
  };
   
  
    useEffect(()=>{
    
    if(selectedChats){
      setMessages(selectedChats.messages)
    }
  },[selectedChats])  

  useEffect(()=>{
    // console.log(containerRef.current?.scrollHeight);
    if(containerRef.current){
      containerRef.current.scrollTop  = 
      containerRef.current.scrollHeight;
        // behavior:"smooth",

      
    
    }
  },[messages]);

  return ( 
    <div  className=' flex-1 flex flex-col  m-5 md:m-10 xl:mx-30 max-md:mt-4 2xl:pr-32 items-center justify-center '>
      {/*  flex-1 flex flex-col  m-5 md:m-10 xl:mx-30 max-md:mt-4 2xl:pr-32 items-center justify-center h-screen w-screen  */}
      {/* Chat messages */}
      <div ref={containerRef}  className='flex-1 overflow-y-auto  '>
        {messages.length === 0 && (
          <div className='h-full flex flex-col items-center justify-between gap-2 text-primary'>
            <img src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark} alt="" className='w-full max-w-56 sm:max-w-68 ' />
            <p className='text-4xl sm:text-6xl  text-center text-gray-400 dark:text-white'> Ask anything </p>
          </div>
        )}

        {messages.map((message , index )=> <Message key={index} message={message}/>)}


        {/* three dots loading */}
        {
          loading && <div className='loader flex items-center gap-1.5 '>
            <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>
            <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>
            <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>

          </div>
        }
      </div>
         

         {mode === 'image' && (
          <label className='inline-flex items-center gap-2 mb-3 text-sm mx-auto'>
            <p className='text-xs'>Publish image generated to Community</p>
            <input type="checkBox" className='cursor-pointer '  checked={isPublished} onChange={(e)=>SetIsPublished(e.target.checked)} />
          </label>
         )}


      {/* Prompt input box */}

      <form onSubmit={onSubmit} className='bg-primary/40 dark:bg-[#583C79]/30 border-primary dark:border-[#80609F]/30 rounded-md w-full max-w-2xl p-3 pl-4 mx-auto flex '>
        <select onChange={(e)=>setMode(e.target.value)} value={mode} className='text-sm pl-3 pr-2 outline-none' >
          <option value="text" className='dark:bg-purple-900'> Text</option>
          <option value="image" className='dark:bg-purple-900'>Image </option>
        </select>

        <input onChange={(e)=>setPrompt(e.target.value)} value={prompt} type="text" placeholder='Type your Prompt here... ' className='flex-1 w-full text-sm outline-none' required />

        <button disabled={loading}> 
          <img src={ loading ? assets.stop_icon : assets.send_icon} className='w-8 cursor-pointer' alt="" />
        </button>
        
      </form>
    
      </div>
  )
} 

export default ChatBox;