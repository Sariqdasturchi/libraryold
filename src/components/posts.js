import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './new.css'; // Create this CSS file for styling
import Header from './header';
import Fade from 'react-reveal';
import slide1 from '../images/news/post-1.jpg';
import slide2 from '../images/news/post-2.jpg';
import slide3 from '../images/news/post-3.jpg';
import slide4 from '../images/news/post-4.jpg';
import slide5 from '../images/news/post-5.jpg';
import slide6 from '../images/news/post-6.jpg';
import slide7 from '../images/news/post-7.jpg';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 576,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
};


function SimpleSlider() {


    return (
        <News className='news mt-3 mb-3'>
            <div className="container">
                <Header title={'Postlar'} />
                <MySlider {...settings}>
                    <Link to='single-news'>
                        <SliderBox>
                            <img src={slide1} alt={`Slide`} />
                            <Link to='/single-post'>
                                <SliderBoxTop>
                                    <SliderBoxGrid>
                                        <Fade left >
                                            <SliderTimeBox>
                                                <p>Time: 05/05/2005</p>
                                            </SliderTimeBox>
                                            <SliderMainBox>
                                                <h5>Title</h5>
                                                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Recusandae, similique.</p>
                                            </SliderMainBox>
                                            <SliderBoxLink>
                                                <Link to='/single-post'>Batafsil</Link>
                                            </SliderBoxLink>
                                        </Fade>
                                    </SliderBoxGrid>
                                </SliderBoxTop>
                            </Link>
                        </SliderBox>
                    </Link>
                    <Link to='single-news'>
                        <SliderBox>
                            <img src={slide2} alt={`Slide`} />
                            <Link to='/single-post'>
                                <SliderBoxTop>
                                    <SliderBoxGrid>
                                        <Fade left >
                                            <SliderTimeBox>
                                                <p>Time: 05/05/2005</p>
                                            </SliderTimeBox>
                                            <SliderMainBox>
                                                <h5>Title</h5>
                                                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Recusandae, similique.</p>
                                            </SliderMainBox>
                                            <SliderBoxLink>
                                                <Link to='/single-post'>Batafsil</Link>
                                            </SliderBoxLink>
                                        </Fade>
                                    </SliderBoxGrid>
                                </SliderBoxTop>
                            </Link>
                        </SliderBox>
                    </Link>
                    <Link to='single-news'>
                        <SliderBox>
                            <img src={slide3} alt={`Slide`} />
                            <Link to='/single-post'>
                                <SliderBoxTop>
                                    <SliderBoxGrid>
                                        <Fade left >
                                            <SliderTimeBox>
                                                <p>Time: 05/05/2005</p>
                                            </SliderTimeBox>
                                            <SliderMainBox>
                                                <h5>Title</h5>
                                                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Recusandae, similique.</p>
                                            </SliderMainBox>
                                            <SliderBoxLink>
                                                <Link to='/single-post'>Batafsil</Link>
                                            </SliderBoxLink>
                                        </Fade>
                                    </SliderBoxGrid>
                                </SliderBoxTop>
                            </Link>
                        </SliderBox>
                    </Link>
                    <Link to='single-news'>
                        <SliderBox>
                            <img src={slide4} alt={`Slide`} />
                            <Link to='/single-post'>
                                <SliderBoxTop>
                                    <SliderBoxGrid>
                                        <Fade left >
                                            <SliderTimeBox>
                                                <p>Time: 05/05/2005</p>
                                            </SliderTimeBox>
                                            <SliderMainBox>
                                                <h5>Title</h5>
                                                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Recusandae, similique.</p>
                                            </SliderMainBox>
                                            <SliderBoxLink>
                                                <Link to='/single-post'>Batafsil</Link>
                                            </SliderBoxLink>
                                        </Fade>
                                    </SliderBoxGrid>
                                </SliderBoxTop>
                            </Link>
                        </SliderBox>
                    </Link>
                    <Link to='single-news'>
                        <SliderBox>
                            <img src={slide5} alt={`Slide`} />
                            <Link to='/single-post'>
                                <SliderBoxTop>
                                    <SliderBoxGrid>
                                        <Fade left >
                                            <SliderTimeBox>
                                                <p>Time: 05/05/2005</p>
                                            </SliderTimeBox>
                                            <SliderMainBox>
                                                <h5>Title</h5>
                                                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Recusandae, similique.</p>
                                            </SliderMainBox>
                                            <SliderBoxLink>
                                                <Link to='/single-post'>Batafsil</Link>
                                            </SliderBoxLink>
                                        </Fade>
                                    </SliderBoxGrid>
                                </SliderBoxTop>
                            </Link>
                        </SliderBox>
                    </Link>
                    <Link to='single-news'>
                        <SliderBox>
                            <img src={slide6} alt={`Slide`} />
                            <Link to='/single-post'>
                                <SliderBoxTop>
                                    <SliderBoxGrid>
                                        <Fade left >
                                            <SliderTimeBox>
                                                <p>Time: 05/05/2005</p>
                                            </SliderTimeBox>
                                            <SliderMainBox>
                                                <h5>Title</h5>
                                                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Recusandae, similique.</p>
                                            </SliderMainBox>
                                            <SliderBoxLink>
                                                <Link to='/single-post'>Batafsil</Link>
                                            </SliderBoxLink>
                                        </Fade>
                                    </SliderBoxGrid>
                                </SliderBoxTop>
                            </Link>
                        </SliderBox>
                    </Link>
                    <Link to='single-news'>
                        <SliderBox>
                            <img src={slide7} alt={`Slide`} />
                            <Link to='/single-post'>
                                <SliderBoxTop>
                                    <SliderBoxGrid>
                                        <Fade left >
                                            <SliderTimeBox>
                                                <p>Time: 05/05/2005</p>
                                            </SliderTimeBox>
                                            <SliderMainBox>
                                                <h5>Title</h5>
                                                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Recusandae, similique.</p>
                                            </SliderMainBox>
                                            <SliderBoxLink>
                                                <Link to='/single-post'>Batafsil</Link>
                                            </SliderBoxLink>
                                        </Fade>
                                    </SliderBoxGrid>
                                </SliderBoxTop>
                            </Link>
                        </SliderBox>
                    </Link>
                </MySlider>
            </div>
        </News>
    );
}


const News = styled.div`
    ul {
        list-style: none !important;

        li {
            list-style-type: none !important;
        }
    }
`

const MySlider = styled(Slider)`
    .slick-dots {
        margin-top: 30px !important;
    }
`

const SliderBox = styled.div`
    height: 500px;
    padding: 15px;
    position: relative;
    overflow: hidden;

    &:hover {
        cursor: pointer;
    }

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        background-position: center;
    }
`

const SliderBoxTop = styled.div`
    position: absolute;
    left: 15px;
    bottom: 15px;
    width: calc(100% - 30px);
    height: 250px;
    z-index: 10;
    transition: all 0.5s;
    background-color: #00000063;

    &:hover {
        background-color: #000;
    }
`

const SliderBoxGrid = styled.div`
    display: grid;
    grid-template-rows: 1fr 2fr 1fr;
    position: absolute;
    bottom: 0;
    width: 100%;
    height: 250px;

    div {
        width: 100%;
        z-index: 10;
        padding-right: 15px;
    }
`

const SliderTimeBox = styled.div`
    display: flex;
    align-items: center;
    padding: 10px;
    overflow: hidden;
    
    p {
        color: #fff;
        opacity: 1 !important;
        line-height: 30px;
    }
`

const SliderMainBox = styled.div`
    padding: 10px;
    overflow: hidden;

    h5 {
        color: #fff;
        opacity: 1 !important;
    }

    p {
        color: #fff;
        opacity: 1 !important;
    }
`

const SliderBoxLink = styled.div`
    padding: 10px;
    overflow: hidden;
`

export default SimpleSlider;