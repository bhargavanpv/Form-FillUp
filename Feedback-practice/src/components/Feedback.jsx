import { useState } from 'react';
import './feedback.css'

function Feedback(){


    //https://script.google.com/macros/s/AKfycbwgAhA4Yt7oaUPUdDiqW08Ra3xC599G1Fz_EVGi75TurQ-9n_E0lKbS9b3NGgy9_UezYg/exec

    const handleSubmit = (e) =>{
        e.preventDefault();
        const url = "https://script.google.com/macros/s/AKfycbwouxUUjh6_IyU-HxgjoL5n8FwqhHHeyv_HQXnVpYFmON4EUUnRs5ZmMT1q9JqF5uJEiw/exec";
        let now = new Date();
        let date = now.toLocaleDateString();
        let time = now.toLocaleTimeString();
        fetch(url,{
            method : "POST",
            headers :{ "Content-Type" : "application/x-www-form-urlencoded" },
            body :  new URLSearchParams({
                Name: e.target.Name.value,
                Email: e.target.Email.value,
                Mood: e.target.mood.value,
                Feedback: e.target.Feedback.value,
                Time: time,
                Date: date
        })})
        .then(res  => {
            console.log(res);
            return res.text();
        })
        .then(data => {
            console.log(data);
            alert(data);
        }).then(data => {
            e.target.reset();
        })
        .catch(error => console.log(error))
        
    }

    return(
        <>
            <div className="formContainer">
                <p className='firstP'>Feel free to send ANYTHING to me (be nice)</p>
                <form onSubmit={handleSubmit}>
                    <div className="first">
                        <div className="left">
                            <label> Your Email : </label>   
                            <input required type="email" name="Email" style={{fontSize : '16px'}}/>
                        </div>
                        <div className="right">
                            <label> Your Name : </label>
                            <input required type="text" name="Name" />
                        </div>
                    </div>
                    <div className="second">
                        <div className="topSecond">
                            <p>How are you feeling!?</p>
                        </div>
                        <div className="bottomSecond">
                            <input type="radio" id='radio1' name = "mood" value="Happy" title="happy"/>
                            <label htmlFor='radio1'>Happy</label>
                            <input type="radio" id ='radio2' name = "mood" value="Goofy" title="goofy"/>
                            <label htmlFor='radio2'>Goofy</label>
                            <input type="radio" id='radio3' name = "mood" value="Not Good" title="nothing"/>
                            <label htmlFor='radio3'>Nothing</label>
                            <input type="radio" id='radio4' name = "mood" value="Not Good" title="sad"/>
                            <label htmlFor='radio4'>Sad</label>
                            <input type="radio" id='radio5' name = "mood" value="Not Good" title="dull"/>
                            <label htmlFor='radio5'>Dull</label>
                        </div>
                    </div>
                    <div className="third">
                        <label>SEND ANYTHING : </label>
                        <textarea name="Feedback" id="1" placeholder="An advice or A good thing you heard before..."/>
                        <button type="submit"> Submit </button>
                    </div>


                </form>
            </div>
        </>
    )

}

export default Feedback;