import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'

const Footer = () => {
  return (
    <footer className='bg-dark text-white pt-5 pb-4'>
      <Container>
        <Row className='text-center text-md-left'>
          <Col md={3} lg={3} xl={3} className='mx-auto mt-3'>
            <h5 className='text-uppercase mb-4 font-weight-bold text-info'>
              <i className='fas fa-shopping-bag mr-2'></i> ShopSphere
            </h5>
            <p className='text-muted' style={{ fontSize: '0.9rem' }}>
              Your ultimate destination for premium electronics, fashion, and lifestyle products. We bring quality and innovation to your doorstep.
            </p>
          </Col>

          <Col md={2} lg={2} xl={2} className='mx-auto mt-3'>
            <h6 className='text-uppercase mb-4 font-weight-bold'>Quick Links</h6>
            <p><a href='/profile' className='text-muted' style={{ textDecoration: 'none' }}>Your Account</a></p>
            <p><a href='/cart' className='text-muted' style={{ textDecoration: 'none' }}>Shipping Rates</a></p>
            <p><a href='/admin/productlist' className='text-muted' style={{ textDecoration: 'none' }}>Sell Products</a></p>
            <p><a href='/' className='text-muted' style={{ textDecoration: 'none' }}>Help Center</a></p>
          </Col>

          <Col md={3} lg={2} xl={2} className='mx-auto mt-3'>
            <h6 className='text-uppercase mb-4 font-weight-bold'>Categories</h6>
            <p><a href='/category/Electronics' className='text-muted' style={{ textDecoration: 'none' }}>Electronics</a></p>
            <p><a href='/category/Clothing' className='text-muted' style={{ textDecoration: 'none' }}>Fashion</a></p>
            <p><a href='/category/Shoes' className='text-muted' style={{ textDecoration: 'none' }}>Footwear</a></p>
            <p><a href='/category/Gaming' className='text-muted' style={{ textDecoration: 'none' }}>Gaming</a></p>
          </Col>

          <Col md={4} lg={3} xl={3} className='mx-auto mt-3'>
            <h6 className='text-uppercase mb-4 font-weight-bold'>Contact</h6>
            <p className='text-muted'><i className='fas fa-home mr-3'></i> New York, NY 10012, US</p>
            <p className='text-muted'><i className='fas fa-envelope mr-3'></i> info@shopsphere.com</p>
            <p className='text-muted'><i className='fas fa-phone mr-3'></i> + 01 234 567 88</p>
          </Col>
        </Row>

        <hr className='mb-4' style={{ borderColor: 'rgba(255,255,255,0.1)' }} />

        <Row className='align-items-center'>
          <Col md={7} lg={8}>
            <p className='text-muted'>
              Copyright &copy; 2026 <strong>ShopSphere</strong>. All rights reserved.
            </p>
          </Col>
          <Col md={5} lg={4}>
            <div className='text-center text-md-right'>
              <ul className='list-unstyled list-inline'>
                <li className='list-inline-item'>
                  <a href='https://facebook.com' target='_blank' rel='noreferrer' className='btn-floating btn-sm text-white' style={{ fontSize: '23px' }}><i className='fab fa-facebook'></i></a>
                </li>
                <li className='list-inline-item'>
                  <a href='https://twitter.com' target='_blank' rel='noreferrer' className='btn-floating btn-sm text-white' style={{ fontSize: '23px' }}><i className='fab fa-twitter'></i></a>
                </li>
                <li className='list-inline-item'>
                  <a href='https://linkedin.com' target='_blank' rel='noreferrer' className='btn-floating btn-sm text-white' style={{ fontSize: '23px' }}><i className='fab fa-linkedin-in'></i></a>
                </li>
                <li className='list-inline-item'>
                  <a href='https://instagram.com' target='_blank' rel='noreferrer' className='btn-floating btn-sm text-white' style={{ fontSize: '23px' }}><i className='fab fa-instagram'></i></a>
                </li>
              </ul>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
