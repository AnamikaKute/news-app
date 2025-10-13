import './Spinner.css'
import  React from 'react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FadeLoader } from 'react-spinners';

function Spinner() {
    const [text, setText] = useState('')
    const [showImg, setShowImg] = useState(true)
    const navigate =useNavigate();
    const navigateToHomeScreen =()=>{
        navigate('/homescreen');
    }
    useEffect(() => {
        setTimeout(() => {
            setText(
                'i waited for 3 seconds to be loaded ,did you see the spinner');
            setShowImg(false);
        navigate('/homescreen');

        }, 3000);
        
    }, []
    )
    return (

        <div className='spinner-container'>
            {
                showImg ? (

                    <div className='splash-wrapper '>

                        <img src='/logo500.jpeg' alt='appLogo' className='splashLogo' />

                        <FadeLoader color="#007bff" height={15} width={5} radius={2} margin={2} />

                        {/* <div className="spinner" /> */}

                    </div>         

                        ) : (
                        <h3 className='fade-in'>{text}</h3>
                        )  
                }   
                    </div>

                )
}
            export default Spinner;