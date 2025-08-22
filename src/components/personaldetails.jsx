
import {
    AppBar,
    Button, styled,
    TextField,
    Toolbar,
    Typography
} from "@mui/material";

const Offset = styled('div')(({theme}) => theme.mixins.toolbar);
const Personaldetails = ({nextStep, prevStep,values,onChange}) => {
    const handleNext = () => {
        nextStep()
    }
    const handlePrevious = () => {
        prevStep()
    }
    return (
        <div>
            <AppBar margin={"none"}>
                <Toolbar sx={{justifyContent: "center", fontWeight: "bold"}}>
                    <Typography variant={"h1"} align={"center"} component="div">
                        Enter personal details
                    </Typography>
                </Toolbar>
            </AppBar>
            <Toolbar/>
            <Offset/>
            <div id="form">
                <TextField sx={{m: 2}} label="Occupation" variant="outlined"
                           name="occupation"
                           value={values.occupation}
                           onChange={onChange}/>
                <TextField sx={{m: 2}} label="City" variant="outlined"
                           name="city"
                           value={values.city}
                          onChange={onChange}/>
                <TextField sx={{m: 2}} label="Bio" variant="outlined"
                           name="bio"
                           value={values.bio}
                           onChange={onChange}/>
            </div>
            <div className="button">
                <Button onClick={handlePrevious} variant="contained"
                        sx={{m: 2, paddingY: 1, paddingX: 3}}>Back</Button>
                <Button onClick={handleNext} variant="contained"
                        sx={{m: 2, paddingY: 1, paddingX: 2}}>Continue</Button>
            </div>
        </div>
    );
};

export default Personaldetails;