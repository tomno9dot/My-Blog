import React from 'react'
import Image from 'next/image'
import {blog_data} from '@/assets/assets'
import Link from 'next/Link'
import {assets} from '@/assets/assets'

const BlogItem = ({title,description,category,image,id}) => {
  return (
    <div className="max-w-[330px] sm:max-w-[300px] bg-white border border-black hover: shadow-[-7px_7px_0px_#000000]">
        <Link href={`/blogs/${id}`}>
        <Image src={image} alt="" width={400} heigth={400} className="border-b border-black" />
        </Link>
        <p className="ml-5 mt-5 px-1 inline-block bg-black text-white text-sm">{category}</p>
    <div className="p-5" >
        <h5 className="mb-2 text-lg font-medium tracking-tight-text-gray-900">{title}</h5>
        <p className="mb-3 text-sm tracking-tigth text-gray-700">{description}</p>
    <Link href={`/blogs/${id}`}>  Read More <Image src={assets.arrow} alt="" className="ml-2" width={12}/>
        </Link>    
        </div>
    </div>
  )
}

export default BlogItem