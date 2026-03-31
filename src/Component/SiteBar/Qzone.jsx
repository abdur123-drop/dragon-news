import React from 'react';

const Qzone = ({data}) => {
    // console.log(data);
    return (
        <div className=' mb-10 border-1 border-gray-800 p-3 rounded-lg'>
            <div className="hover-3d">
  {/* content */}
  <figure className="max-w-100 rounded-lg">
    <img src={data.image_url} alt="3D card" />
  </figure>
  {/* 8 empty divs needed for the 3D effect */}
  <div></div>
  <div></div>
  <div></div>
  <div></div>
  <div></div>
  <div></div>
  <div></div>
  <div></div>
</div>
<p>{data.title}</p>
        </div>
    );
};

export default Qzone;