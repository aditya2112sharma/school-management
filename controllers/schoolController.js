const db = require('../db')

function addSchool(req,res){
    const {name,address,latitude,longitude} = req.body
    const lat = Number(latitude);
    const lon = Number(longitude);

    if (!name || !address){
        return res.status(400).json({message: "name and address is empty or not given"})
    }
    
    if (isNaN(lat) || isNaN(lon)){
        return res.status(400).json({message: "Longitude and latitude must be given"})
    }
    db.query( `INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)`, [name,address,lat,lon], (err,result)=>{
        if(err){
            return res.status(500).json({error:err.message})
        }
        res.status(201).json({
            message: "School is added to db",
            schoolId: result.insertId
        })
    })
}
function listSchools(req,res){
    const {latitude,longitude} = req.query
    if (!latitude || !longitude){
        return res.status(400).json({message: "Latitude and longitude required"})
    }
    const userLat = parseFloat(latitude)
    const userLon = parseFloat(longitude)
    db.query('SELECT * FROM schools', (err,results)=>{
        if(err){
            return res.status(500).json({error:err.message})
        }
        const schoolsDist = results.map(school=>{
            const dist = getDistance(
                userLat,userLon,
                school.latitude,
                school.longitude
            )
            return {...school,dist}
        })
        schoolsDist.sort((a,b)=>a.dist-b.dist)
        res.json(schoolsDist)
    })
}

function getDistance(lat1, lon1, lat2, lon2) {
  const toRad = val => (val * Math.PI) / 180;

  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
    Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
module.exports = {addSchool,listSchools}