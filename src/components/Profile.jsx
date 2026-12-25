import React from 'react'

function Profile({formData,setFormData,error}) {
  const {name,age,email} = formData
  console.log(name,age,email)
  const handleFormDataChange = (e,field) =>{
    setFormData((prevData) =>({...prevData , 
      [field]:e.target.value
    }))
  }
  return (
    <div className='tab-block'>      
      <div className='field-block'>
        <label>Name: </label>
        <input type='text' value={name}  onChange={(e)=>{handleFormDataChange(e,"name")}}/>
      {error.name && <span className='error'>{error.name}</span>}
      </div>
      <div className='field-block'>
        <label className='field-block-label'>Age: </label>
        <input className='field-block-input' type='number' value={age}  onChange={(e)=>{handleFormDataChange(e,"age")}}/>
      {error.age && <span className='error'>{error.age}</span>}
      </div>
      <div className='field-block'>
        <label className='field-block-label'>Email: </label>
       <input className='field-block-input' type='text' value={email}  onChange={(e)=>{handleFormDataChange(e,"email")}}/>
      {error.email && <span className='error'>{error.email}</span>}
      </div>
    </div>
  )
}

export default Profile
