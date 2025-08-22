import React from 'react';
import {
    AppBar, Button, List, ListItem,
    ListItemButton, ListItemText,
    styled,
    Toolbar,
    Typography
} from "@mui/material";

const Offset = styled('div')(({theme}) => theme.mixins.toolbar);
const Confirm = ({nextStep,prevStep,values}) => {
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
                        Confirm
                    </Typography>
                </Toolbar>
            </AppBar>
            <Toolbar/>
            <Offset/>
           <List className="list">
               <ListItem>
                   <ListItemText sx={{textAlign:"center"}} primary="First Name" secondary={values.firstName}  />
               </ListItem>
               <ListItem>
                   <ListItemText sx={{textAlign:"center"}} primary="Last Name" secondary={values.lastName} />
               </ListItem>
               <ListItem>
                   <ListItemText sx={{textAlign:"center"}} primary="Email" secondary={values.email} />
               </ListItem>
                <ListItem>
                   <ListItemText sx={{textAlign:"center"}} primary="Occupation" secondary={values.occupation} />
               </ListItem>
                <ListItem>
                   <ListItemText sx={{textAlign:"center"}} primary="City" secondary={values.city} />
               </ListItem>
                <ListItem>
                   <ListItemText sx={{textAlign:"center"}} primary="Bio" secondary={values.bio} />
               </ListItem>
           </List>
           <div className="button">
                <Button onClick={handlePrevious} variant="contained"
                        sx={{m: 2, paddingY: 1, paddingX: 3}}>Back</Button>
                <Button onClick={handleNext} variant="contained"
                        sx={{m: 2, paddingY: 1, paddingX: 2}}>Confirm</Button>
            </div>
        </div>
    );
};

export default Confirm;