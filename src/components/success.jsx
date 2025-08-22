import React from 'react';
import {Button} from "@mui/material";

const Success = ({prevStep}) => {
    const handlePrevious = () => {
        prevStep()
    }
    return (
        <div>
            <h1>Thank you for submitting the form.</h1>
            <h5>We will email you with further details.</h5>
            <Button onClick={handlePrevious} variant="contained"
                        sx={{m: 2, paddingY: 1, paddingX: 3}}>Back</Button>
        </div>
    );
};

export default Success;