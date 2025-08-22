
import {
    AppBar,
    Button,
    styled,
    TextField,
    Toolbar,
    Typography
} from "@mui/material";

const Offset = styled('div')(({theme}) => theme.mixins.toolbar);
const Userdetails = ({nextStep,values,onChange}) => {

    return (
        <div>
            <AppBar>
                <Toolbar sx={{justifyContent: "center", fontWeight: "bold"}}>
                    <Typography variant={"h1"} align={"center"} component="div">
                        Enter user details
                    </Typography>
                </Toolbar>
            </AppBar>
            <Toolbar/>
            <Offset/>
            <div id="form">
                <TextField sx={{m: 2}} label="FirstName" variant="outlined"
                           name="firstName"
                           value={values.firstName}
                           onChange={onChange}/>
                <TextField sx={{m: 2}} label="LastName" variant="outlined"
                           name="lastName"
                           value={values.lastName}
                           onChange={onChange}/>
                <TextField sx={{m: 2}} label="Email" variant="outlined"
                           name="email"
                           value={values.email}
                           onChange={onChange}/>
            </div>
            <Button onClick={()=>nextStep()} variant="contained"
                    sx={{m: 2, paddingY: 1, paddingX: 2}}>Continue</Button>
        </div>
    );
};

export default Userdetails;