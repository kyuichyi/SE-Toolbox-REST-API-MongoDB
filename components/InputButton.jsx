'use client'

import { Plus } from 'lucide-react'

const InputButton = () => {
  return (
    <div className="flex bg-red-100 justify-end px-4 py-4 rounded-b-lg">
      <button
        className="flex items-center text-white transition ease-in-out delay-50 bg-gray-900 hover:scale-105 hover:bg-gray-800 duration-200 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2"
        onClick={() => {
          console.log('clicked')
        }}
      >
        <Plus className="pr-2" /> Add address
      </button>
    </div>
  )
}

export default InputButton

const onSubmit = async (data) => {
  try {
    await axios.post('http://localhost:8080/api/addresses', data)
    setOpen(false)
  } catch (error) {
    console.error('Error creating address:', error)
  }
}

<form onSubmit={form.handleSubmit(onSubmit)} className="w-2/3 space-y-6">
  {/* // add code for form fields that take title and description of  address */}
  

  {/* ... // existing InputButton code */}
</form>