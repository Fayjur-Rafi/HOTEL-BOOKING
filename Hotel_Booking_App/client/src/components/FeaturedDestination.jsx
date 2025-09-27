import React from 'react'
import { roomsDummyData } from '../assets/assets'
import HotelCard from './HotelCard'
import Title from './Title'
import { useNavigate } from 'react-router-dom'

const FeaturedDestination = () => {
  const navigate = useNavigate();
  return (
    <div className="py-10 bg-gray-50">
      <Title title='Featured Destination' subtitle='Discover our handpicked selection of exceptional properties around the world, offering unparalleled luxury and inforgettable experiences.' />
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 mt-15">
        {roomsDummyData.slice(0,4).map((room,index)=>(
          <div 
            key={room._id} 
            className="transform hover:scale-105 transition duration-300"
          >
            <HotelCard room={room} index={index} />
          </div>
        ))}
      </div>
      <button 
  onClick={() => { navigate('/rooms'); scrollTo(0,0) }} 
  className="my-16 px-6 py-3 text-sm font-medium border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-all cursor-pointer block mx-auto"
>
  View All Destinations
</button>

    </div>
  )
}

export default FeaturedDestination
