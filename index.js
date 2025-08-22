// send all data request to: http://www.omdbapi.com/?apikey=[yourkey]&
// send all poster request to: http://img.omdbapi.com/?apikey=[yourkey]&

import { OMDb_API_KEY } from "./config.local.js";

const fetchData = async (movieTitle) => {

    const apiKey = `${OMDb_API_KEY}`;
    const url = 'http://www.omdbapi.com/';
    
    const response = await axios.get(`${url}/`, 
        {
            params: {
                apikey: apiKey,
                s: movieTitle,
            }
        });

        return response.data;
};
