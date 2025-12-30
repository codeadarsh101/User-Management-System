import { Container, Card, Button, Row, Col } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useSelector } from 'react-redux';
import { FaUser, FaUserShield } from 'react-icons/fa';
import { PROFILE_IMAGE_DIR_PATH } from '../utils/constants';

const Hero = () => {

  const { userInfo } = useSelector((state) => state.auth);

  return (
    <div className='py-5' style={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center'
    }}>
      <Container className='d-flex justify-content-center'>
        <Card className='p-5 d-flex flex-column align-items-center hero-card w-75' 
              style={{
                borderRadius: '20px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                background: 'rgba(255,255,255,0.95)'
              }}>
          {userInfo ? (
            <>
              {userInfo.profileImageName && (
                <img
                  src={PROFILE_IMAGE_DIR_PATH + userInfo.profileImageName}
                  alt={userInfo.name}
                  style={{
                    width: '150px',
                    height: '150px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '5px solid #667eea',
                    boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
                    marginBottom: '20px'
                  }}
                />
              )}
              <h2 className='text-center mb-3' style={{ 
                color: '#667eea',
                fontWeight: 'bold' 
              }}>
                Welcome back {userInfo.name}
              </h2>
              <p className='text-center mb-4' style={{ 
                fontSize: '1.1rem',
                color: '#666' 
              }}>
                📧 {userInfo.email}
              </p>
              <div className='d-flex'>
                <LinkContainer to='/profile'>
                  <Button 
                    variant='primary' 
                    size='lg'
                    style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      border: 'none',
                      padding: '12px 40px',
                      borderRadius: '10px',
                      fontWeight: 'bold',
                      boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                      transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-3px)';
                      e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                    }}
                  >
                    Manage Profile
                  </Button>
                </LinkContainer>
              </div>
            </>
          ) : (
            <>
              <h1 className='text-center mb-4' style={{ 
                color: '#667eea',
                fontWeight: 'bold',
                fontSize: '2.5rem'
              }}>
                Welcome to User Management System
              </h1>
              <p className='text-center mb-5' style={{ 
                fontSize: '1.2rem',
                color: '#666' 
              }}>
                Choose your role to continue
              </p>

              <Row className='w-100 g-4'>
                {/* User Login Card */}
                <Col md={6}>
                  <Card 
                    className='h-100 text-center border-0' 
                    style={{ 
                      borderRadius: '15px',
                      boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-10px)';
                      e.currentTarget.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                    }}
                  >
                    <Card.Body className='d-flex flex-column justify-content-between p-4'>
                      <div>
                        <div className='mb-3' style={{ fontSize: '5rem' }}>
                          <FaUser />
                        </div>
                        <h3 className='mb-3' style={{ fontWeight: 'bold' }}>User Dashboard</h3>
                        <p className='mb-4' style={{ fontSize: '1rem', opacity: '0.9' }}>
                          Access your profile, update information, and manage your personal account
                        </p>
                      </div>
                      <LinkContainer to='/login'>
                        <Button 
                          variant='light' 
                          size='lg' 
                          className='w-100'
                          style={{
                            fontWeight: 'bold',
                            padding: '12px',
                            borderRadius: '10px',
                            color: '#667eea',
                            border: '2px solid white',
                            transition: 'all 0.3s'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.background = 'white';
                            e.target.style.color = '#667eea';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.color = 'white';
                          }}
                        >
                          Login as User
                        </Button>
                      </LinkContainer>
                    </Card.Body>
                  </Card>
                </Col>

                {/* Admin Login Card */}
                <Col md={6}>
                  <Card 
                    className='h-100 text-center border-0' 
                    style={{ 
                      borderRadius: '15px',
                      boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                      color: 'white'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-10px)';
                      e.currentTarget.style.boxShadow = '0 10px 30px rgba(245, 87, 108, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                    }}
                  >
                    <Card.Body className='d-flex flex-column justify-content-between p-4'>
                      <div>
                        <div className='mb-3' style={{ fontSize: '5rem' }}>
                          <FaUserShield />
                        </div>
                        <h3 className='mb-3' style={{ fontWeight: 'bold' }}>Admin Dashboard</h3>
                        <p className='mb-4' style={{ fontSize: '1rem', opacity: '0.9' }}>
                          Manage all users, activate/deactivate accounts, and oversee the system
                        </p>
                      </div>
                      <LinkContainer to='/admin/login'>
                        <Button 
                          variant='light' 
                          size='lg' 
                          className='w-100'
                          style={{
                            fontWeight: 'bold',
                            padding: '12px',
                            borderRadius: '10px',
                            color: '#f5576c',
                            border: '2px solid white',
                            transition: 'all 0.3s'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.background = 'white';
                            e.target.style.color = '#f5576c';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.color = 'white';
                          }}
                        >
                          Login as Admin
                        </Button>
                      </LinkContainer>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              <div className='mt-5 text-center'>
                <p style={{ color: '#666', fontSize: '1rem' }}>
                {' '}
                  <LinkContainer to='/register'>
                    <a href='#' style={{ 
                      textDecoration: 'none', 
                      fontWeight: 'bold',
                      color: '#667eea'
                    }}>
                    
                    </a>
                  </LinkContainer>
                </p>
              </div>
            </>
          )}
        </Card>
      </Container>
    </div>
  );
};

export default Hero;