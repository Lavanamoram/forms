import React,{useState} from "react";
import "../App.css";
function Forms(){
    const [name,setName]=useState(" ");
    const [mail,setMail]=useState(" ");
    const [message,SetMessage]=useState(" ");
    const [submittedData,SetSubmittedData]=useState(null);

    const handleSubmit=(e)=>{
        e.preventDefault();

    const feedback={name,mail,message};
    SetSubmittedData(feedback);

    setName("");
    setMail("");
    SetMessage("");
    };

    return(
        <div className="form-container">
            <form onSubmit={handleSubmit}>
                <input 
                type="text"
                placeholder="Enter Your Name"
                value={name}
                onChange={(e)=>setName(e.target.value)}
                required
                />
                <input 
                type="text"
                placeholder="Enter Your pass"
                value={mail}
                onChange={(e)=>setMail(e.target.value)}
                required
                />
                <input
                placeholder="write your feeedback"
                value={message}
                onChange={(e)=>SetMessage(e.target.value)}
                required
                />
                <button type="submit">submit feedback</button>

                {submittedData &&(
                    <div className="feedback-display">
                        <h3>submitted Feedback</h3>
                        <p><strong>Name:</strong>{submittedData.name}</p>
                        <p><strong>Email:</strong>{submittedData.Email}</p>
                        <p><strong>Message:</strong>{submittedData.message}</p>

                    </div>
                )}

            </form>

        </div>
    );

}
export default Forms;
