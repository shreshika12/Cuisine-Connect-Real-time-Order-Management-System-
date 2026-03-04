import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, increaseQuantity, decreaseQuantity } from '../redux/actions/cartActions';
import NavbarTop from '../ReusableComponents/NavbarTop';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from 'react-bootstrap';
import Footer from '../ReusableComponents/FooterComp';



const menuList = [
  {
      id: 1,
      name: "Burger",
      price: 10,
      image: "https://img.freepik.com/free-photo/delicious-burger-with-fresh-ingredients_23-2150857908.jpg", // Burger image
      description: "A delicious burger with lettuce, tomato, and cheese.",
      tag: "veg"
  },
  {
      id: 2,
      name: "Pizza",
      price: 20,
      image: "https://media.istockphoto.com/id/1442417585/photo/person-getting-a-piece-of-cheesy-pepperoni-pizza.jpg?s=612x612&w=0&k=20&c=k60TjxKIOIxJpd4F4yLMVjsniB4W1BpEV4Mi_nb4uJU=", // Pizza image
      description: "A classic pizza topped with mozzarella and fresh basil.",
      tag: "veg"
  },
  {
      id: 3,
      name: "Pasta",
      price: 15,
      image: "https://assets.epicurious.com/photos/5988e3458e3ab375fe3c0caf/1:1/w_3607,h_3607,c_limit/How-to-Make-Chicken-Alfredo-Pasta-hero-02082017.jpg", // Pasta image
      description: "Pasta tossed in a rich and creamy Alfredo sauce.",
      tag: "nonveg"
  },
  {
      id: 4,
      name: "Biryani",
      price: 25,
      image: "https://www.shutterstock.com/image-photo/chicken-biryani-quick-tasty-dum-600nw-2468105649.jpg", // Biryani image
      description: "A flavorful biryani made with aromatic spices and basmati rice.",
      tag: "nonveg"
  },
  {
      id: 5,
      name: "Noodles",
      price: 15,
      image: "https://t3.ftcdn.net/jpg/06/10/03/82/360_F_610038219_jVhQanmTK0WUw2NO0lPhQBUqdQiLzTOs.jpg", // Noodles image
      description: "Stir-fried noodles with vegetables and savory sauce.",
      tag: "veg"
  },
];


const tags = ["veg", "nonveg", "dessert", "beverage"];

export default function Menu() {
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.cartItems);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTag, setSelectedTag] = useState('');

    const handleAddToCart = (item) => {
        dispatch(addToCart(item));
    };

    const handleIncrease = (id) => {
        dispatch(increaseQuantity(id));
    };

    const handleDecrease = (id) => {
        dispatch(decreaseQuantity(id));
    };

    const getQuantity = (id) => {
        const item = cartItems.find(item => item.id === id);
        return item ? item.quantity : 0;
    };

    const filteredMenuList = menuList.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTag = selectedTag ? item.tag === selectedTag : true;
        return matchesSearch && matchesTag;
    });

    return (
        <>
            <NavbarTop />
            <div className="menuSection">
                <Container className="menuContainer">
                    <div>
                        <h1>Menu</h1>
                        <p>Explore our menu</p>
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                        <div className="filter-buttons">
                            {tags.map(tag => (
                                <Button
                                    key={tag}
                                    variant={selectedTag === tag ? "primary" : "secondary"}
                                    onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
                                    className="filter-button"
                                >
                                    {tag}
                                </Button>
                            ))}
                        </div>
                    </div>
                    <Row>
                        {filteredMenuList.map((item) => {
                            const quantity = getQuantity(item.id);
                            return (
                                <Col xs={12} lg={3} key={item.id}>
                                    <Card style={{ width: '18rem', padding: '10px', margin: '20px' }}>
                                        <Card.Img variant="top" src={item.image} alt={item.name} />
                                        <Card.Body>
                                            <Card.Title>{item.name}</Card.Title>
                                            <Card.Text style={{fontSize:"small", textAlign:"left"}}>{item.description}</Card.Text>
                                            {quantity === 0 ? (
                                                <Button variant="primary" onClick={() => handleAddToCart(item)}>
                                                    Add to Cart
                                                </Button>
                                            ) : (
                                                <div className="quantity-controls">
                                                    <Button onClick={() => handleDecrease(item.id)}>-</Button>
                                                    <span>{quantity}</span>
                                                    <Button onClick={() => handleIncrease(item.id)}>+</Button>
                                                </div>
                                            )}
                                        </Card.Body>
                                    </Card>
                                </Col>
                            );
                        })}
                    </Row>
                </Container>
            </div>
            <Footer />
        </>
    );
}
