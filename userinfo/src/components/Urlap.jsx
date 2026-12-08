import { useState } from "react"

export default function Urlap(){
    const [formData, setFormData] = useState({
        fullname: '',
        email: '',
        password: '',
        confirm_passwprd: '',
        gender: '',
        dob: '',
        address: 'Noida Sector 137'
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    }
    return(
        <div className="form-container">
        <form action="#" method="post">
            <fieldset>
                <legend>User personal information</legend>

                <label htmlFor="fullname">Enter your full name</label>
                <input type="text" id="fullname" name="fullname" value="Rahul Kumar" onChange={handleChange}/>

                <label htmlFor="email">Enter your email</label>
                <input type="email" id="email" name="email" value="geeks@12345gmail.com" onChange={handleChange}/>

                <label htmlFor="password">Enter your password</label>
                <input type="password" id="password" name="password" onChange={handleChange}/>

                <label htmlFor="confirm_password">Confirm your password</label>
                <input type="password" id="confirm_password" name="confirm_password" onChange={handleChange}/>

                <label>Enter your gender</label>
                <div className="radio-group">
                    <label><input type="radio" name="gender" value="male" checked onChange={handleChange}/> Male</label>
                    <label><input type="radio" name="gender" value="female" onChange={handleChange}/> Female</label>
                    <label><input type="radio" name="gender" value="others" onChange={handleChange}/> Others</label>
                </div>

                <label htmlFor="dob">Enter your Date of Birth</label>
                <input type="date" id="dob" name="dob" value="2009-06-10" onChange={handleChange}/>

                <label htmlFor="address">Enter your Address:</label>
                <textarea id="address" name="address" onChange={handleChange}></textarea>

                <button type="submit" className="submit-btn" onClick={handleSubmit}>submit</button>
            </fieldset>
        </form>
    </div>
    )
}