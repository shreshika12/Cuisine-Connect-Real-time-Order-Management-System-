import React from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap';
import NavbarTop from '../ReusableComponents/NavbarTop';
import { useSelector } from 'react-redux';
import Footer from '../ReusableComponents/FooterComp';
export default function Home() {
    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
    const user = useSelector((state) => state.auth.user);
    console.log(isAuthenticated, user)
  return (
    <>
    <NavbarTop/>
    <div className='heroSection'>
    <div>
      {isAuthenticated ? (
        <h2>Welcome, {localStorage.getItem('email')}!</h2>
      ) : null}
    </div>
        <Container className='heroContainer'>
            <Row>
                <Col xs={12} lg={6}>
                    <div className='heroLeftSection'>
                        <div >
                            <p style={{fontSize:"small", color:"#FC8A06", fontWeight:"bold"}}>Dine In, Reserve Table, Take Away and Order Online</p>
                            <h1>Feast Your Sences,</h1>
                            <h1 style={{color:"#FC8A06"}}>Fast and Fresh</h1>
                            <Button style={{marginTop:"20px", backgroundColor:"#FC8A06", border:"none"}}>Order Now</Button>
                        </div>
                    </div>
                </Col>
                <Col className="d-none d-lg-block" lg={6}>
                    <div className='heroRightSection'>
                        <img src='./images/heroImage3.png' alt='hero' style={{height:"50vh", width:"70vh"}}/>
                    </div>
                
                </Col>
            </Row>
        </Container>
        <Container className='exclusiveDealsSection'>
            <div>
                
            </div>
            <div style={{display:"flex", flexDirection:"row", justifyContent:"space-between"}}>
                <div>
                    <h4>Exclusive Deals</h4>
                    <p>Get exclusive deals on your favourite meals</p>
                </div>
                <div>
                    <Button style={{backgroundColor:"#FC8A06", border:"none"}}>View All</Button>
                </div>
            </div>
            <Row>
                <Col xs={12} lg={4}>
                    <img src="./images/event1.png" alt=""  style={{width:"100%", padding:"10px"}}/>
                </Col>
                <Col xs={12} lg={4}>
                    <img src="./images/event2.png" alt="" style={{width:"100%", padding:"10px"}}/>
                </Col>
                <Col xs={12} lg={4}>
                    <img src="./images/event3.png" alt="" style={{width:"100%", padding:"10px"}}/>
                </Col>
            </Row>

        </Container>
        <Container className='exclusiveDealsSection'>
            <div style={{display:"flex", flexDirection:"row", justifyContent:"space-between"}}>
                <div>
                    <h4>Popular Categories</h4>
                    <p>Our best selling meals</p>
                </div>
                <div>
                    <Button style={{backgroundColor:"#FC8A06", border:"none"}}>View All</Button>
                </div>
            </div>
            <Row>
                <Col xs={12} lg={2}>
                    <img src="./images/popCat1.png" alt=""  style={{width:"100%", padding:"10px"}}/>
                </Col>
                <Col xs={12} lg={2}>
                    <img src="./images/popCat2.png" alt="" style={{ width:"100%",padding:"10px"}}/>
                </Col>
                <Col xs={12} lg={2}>
                    <img src="./images/popCat3.png" alt="" style={{ width:"100%",padding:"10px"}}/>
                </Col>
                <Col xs={12} lg={2}>
                    <img src="./images/popCat4.png" alt="" style={{ width:"100%",padding:"10px"}}/>
                </Col>
                <Col xs={12} lg={2}>
                    <img src="./images/popCat5.png" alt="" style={{ width:"100%",padding:"10px"}}/>
                </Col>
                <Col xs={12} lg={2}>
                    <img src="./images/popCat6.png" alt="" style={{ width:"100%",padding:"10px"}}/>
                </Col>
            </Row>
        </Container>
        <Container className='promotContainer'>
            <Row>
                <Col lg={6} xs={12}>
                    <img src="./images/promot1.png" alt="" style={{width:"100%", padding:"10px"}}/>
                </Col>
                <Col lg={6} xs={12}>
                    <img src="./images/promot2.png" alt="" style={{width:"100%", padding:"10px"}}/>
                </Col>
            </Row>
        </Container>

    </div>
    <Footer/>
    </>
  )
}
