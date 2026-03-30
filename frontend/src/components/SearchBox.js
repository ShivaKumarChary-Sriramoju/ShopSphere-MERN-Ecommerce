import React, { useState } from 'react'
import { Form, Button } from 'react-bootstrap'

const SearchBox = ({ history }) => {
  const [keyword, setKeyword] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    if (keyword.trim()) {
      history.push(`/search/${keyword}`)
    } else {
      history.push('/')
    }
  }

  return (
    <Form onSubmit={submitHandler} inline className='search-box-wrapper'>
      <div className='search-box-container'>
        <Form.Control
          type='text'
          name='q'
          onChange={(e) => setKeyword(e.target.value)}
          placeholder='Search your favorites...'
          className='search-input'
        ></Form.Control>
        <Button type='submit' variant='outline-light' className='search-btn'>
          <i className='fas fa-search'></i>
        </Button>
      </div>
    </Form>
  )
}

export default SearchBox
