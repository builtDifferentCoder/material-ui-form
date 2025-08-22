import React, {useState} from 'react';
import Personaldetails from "./personaldetails.jsx";
import Confirm from "./confirm.jsx";
import Success from "./success.jsx";
import Userdetails from "./userdetails.jsx";


const Userform = () => {
    const [step,setStep]=useState(1);
    const [values,setValues]=useState({
        firstName:"",
        lastName:"",
        email:"",
        occupation:"",
        city:"",
        bio:""
    });
    const nextStep=()=>{
        setStep(prev=>prev+1)
    }
    const prevStep=()=>{
        setStep(prev=>prev-1)
    }
   const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };
   switch (step) {
       case 1:
           return <Userdetails nextStep={nextStep} values={values} onChange={handleChange}/>;
       case 2:
           return <Personaldetails nextStep={nextStep} prevStep={prevStep} onChange={handleChange} values={values} />
       case 3:
           return <Confirm nextStep={nextStep} prevStep={prevStep} values={values} />
       case 4:
           return <Success prevStep={prevStep} />
   }
};

export default Userform;