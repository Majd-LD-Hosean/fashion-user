'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import React, { Dispatch, SetStateAction, useRef } from 'react'
import { IoSearch } from 'react-icons/io5'

type SearchFieldProps = {
  word: string
  setWord?: Dispatch<SetStateAction<string>>
}
function SearchField({ word, setWord }: SearchFieldProps) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const onChangeHandler = async (value: string) => {
    console.log('test')
    const url = new URL(window.location.href)
    const params = new URLSearchParams(url.search)
    params.set('search', value)
    router.push(`${url.pathname}?${params.toString()}`)
    setTimeout(() => {
      //   setWord(value)
    }, 1000)
  }
  return (
    <div className="group flex items-center rounded-md border border-dark-500 bg-transparent text-dark-500">
      <label htmlFor="search">
        <IoSearch size={'2.5rem'} className="rounded-s-md px-2" />
      </label>
      <input
        name="search"
        id="search"
        defaultValue={word}
        onChange={(event) => {
          onChangeHandler(event.target.value)
        }}
        type="text"
        className=" w-12 rounded-e-md bg-transparent px-2 py-2 transition-all placeholder:text-dark-500 focus:w-48 focus:outline-none"
        placeholder="بحث"
      />
    </div>
  )
}

export default SearchField
