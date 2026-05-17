import { useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import './App.css'
import menuIcon from '../images/icon-menu.svg'
import logo from '../images/logo.svg'
import CartIcon from '../images/icon-cart.svg?react'
import avatar from '../images/image-avatar.png'
import img1 from '../images/image-product-1.jpg'
import img1Thumb from '../images/image-product-1-thumbnail.jpg'
import img2 from '../images/image-product-2.jpg'
import img3 from '../images/image-product-3.jpg'
import img4 from '../images/image-product-4.jpg'
import LeftIcon from '../images/icon-previous.svg?react'
import RightIcon from '../images/icon-next.svg?react'
import PlusIcon from '../images/icon-plus.svg?react'
import MinusIcon from '../images/icon-minus.svg?react'
import CloseIcon from '../images/icon-close.svg?react'
import deleteIcon from '../images/icon-delete.svg'

import { AnimatePresence, motion } from 'motion/react'
import { useMediaQuery } from 'react-responsive'

const images = [img1, img2, img3, img4]

const Header = ({ setVisibility, setCartVisibility, isDesktop, isMobile }) => {
  return (
    <div className='bg-white flex z-50 flex-row w-full top-0 relative py-4.5 px-5 items-center justify-between md:px-2 lg:px-6 xl:py-8 md:border-b md:border-[#b6bcc8]'>
      <div className='flex flex-row gap-4 items-center'>
        {isMobile && (
          <div onClick={() => setVisibility(p => p == 0 ? 1 : 0)}>
            <img src={menuIcon} alt="" className='h-3.5 w-3.5'/>
          </div>
        )}
        <img src={logo} alt="" className='-mt-[3px]'/>
        {isDesktop && (
          <div className='flex flex-row md:gap-4 xl:gap-10 text-sm md:ml-4 xl:ml-14 text-[#68707d]'>
            <p className='before:absolute before:bottom-0 hover:before:border-b-4 before:border-b-0 before:border-[#ff7d1a] before:transition-all before:duration-200 before:w-18 hover:cursor-pointer hover:text-black transition'>Collections</p>
            <p className='before:absolute before:bottom-0 hover:before:border-b-4 before:border-b-0 before:border-[#ff7d1a] before:transition-all before:duration-200 before:w-7 hover:cursor-pointer hover:text-black transition'>Men</p>
            <p className='before:absolute before:bottom-0 hover:before:border-b-4 before:border-b-0 before:border-[#ff7d1a] before:transition-all before:duration-200 before:w-13 hover:cursor-pointer hover:text-black transition'>Women</p>
            <p className='before:absolute before:bottom-0 hover:before:border-b-4 before:border-b-0 before:border-[#ff7d1a] before:transition-all before:duration-200 before:w-11 hover:cursor-pointer hover:text-black transition'>About</p>
            <p className='before:absolute before:bottom-0 hover:before:border-b-4 before:border-b-0 before:border-[#ff7d1a] before:transition-all before:duration-200 before:w-13 hover:cursor-pointer hover:text-black transition'>Contact</p>
          </div>
        )}
      </div>
      <div className='flex flex-row gap-6 xl:gap-10 items-center'>
        <CartIcon className='w-5 h-5 hover:cursor-pointer' onClick={() => setCartVisibility(p => p == 0 ? 1 : 0)} />
        <img src={avatar} alt="" className='w-7 h-7 md:w-9 md:h-9 xl:w-11 xl:h-11 hover:cursor-pointer'/>
      </div>
    </div>
  )
}

const Sidebar = ({ visibility, setVisibility }) => {
  return (
    <AnimatePresence>
      {visibility && (
        <motion.div className='bg-white flex flex-col gap-10 fixed top-0 z-70 bottom-0 left-0 right-40 p-6'
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ duration: 0.3 }}
        >
          <div onClick={() => setVisibility(p => p == 0 ? 1 : 0)}>
            <CloseIcon className='w-5 h-5' />
          </div>
          <div className='flex flex-col gap-4 font-bold'>
            <p>Collections</p>
            <p>Men</p>
            <p>Women</p>
            <p>About</p>
            <p>Contact</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const ImageContainerMobile = ({ showImg, setShowImg }) => {
  return (
    <div className='h-80 relative'>
      <AnimatePresence>
        <motion.img key={showImg} src={images[showImg]} alt="" className='w-full h-full object-cover absolute inset-0'
          style={{ willChange: 'transform', pointerEvents: 'none' }}
          initial={{ x: 350 }}
          animate={{ x: 0 }}
          exit={{ x: -350 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        />
      </AnimatePresence>
      <button className='absolute top-35 left-4 w-9 h-9 flex items-center justify-center bg-white rounded-full group' onClick={() => setShowImg(p => p == 0 ? 3 : p - 1)}>
        <LeftIcon className='-ml-1 h-4 group-hover:text-[#ff7d1a] transition' />
      </button>
      <button className='absolute top-35 right-4 w-9 h-9 flex items-center justify-center bg-white rounded-full group' onClick={() => setShowImg(p => p == 3 ? 0 : p + 1)}>
        <RightIcon className='-mr-1 h-4 group-hover:text-[#ff7d1a] transition' />
      </button>
    </div>
  )
}

const ImageContainerDesktop = ({ showImg, setShowImg, setVisibility }) => {
  return (
    <div className='flex flex-col items-center gap-12'>
      <AnimatePresence mode='wait'>
        <motion.div key={showImg} className='xl:w-110 xl:h-110 md:w-75 md:h-75 lg:w-92.5 lg:h-92.5 rounded-2xl overflow-hidden hover:cursor-pointer' onClick={() => setVisibility(1)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <img src={images[showImg]} alt="" />
        </motion.div>
      </AnimatePresence>
      <div className='flex flex-row items-center justify-evenly w-full lg:px-2 2xl:px-4'>
        {images.map((i, index) => (
          <div className={`${showImg == index ? "border-[2.5px]" : "border-none"} border-[#ff7d1a] relative xl:w-20 xl:h-20 md:w-15 md:h-15 lg:w-17.5 lg:h-17.5 rounded-2xl overflow-hidden transition hover:cursor-pointer`} onClick={() => setShowImg(index)}>
            <img src={i} alt="" className=''/>
            <AnimatePresence>
              {showImg == index && (
                <motion.div className='absolute inset-0 bg-white/75 z-60'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  )
}

const MainSection = () => {
  return (
    <div className='flex flex-col p-5 gap-5 xl:gap-8'>
      <div className='flex flex-col gap-3 xl:gap-4'>
        <p className='text-[#68707d] font-semibold tracking-widest text-[0.825rem]'>SNEAKER COMPANY</p>
        <h1 className='text-3xl font-bold leading-8 xl:text-[3.33rem] xl:leading-none'>Fall Limited Edition Sneakers</h1>
      </div>
      <p className='text-[#68707d] text-[0.975rem] xl:text-[1.2rem] xl:mt-2'>These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they’ll withstand everything the weather can offer.</p>
      <div className='flex flex-row md:flex-col justify-between mt-1 items-center md:items-start md:gap-2 xl:gap-4'>
        <div className='flex flex-row gap-4 items-center'>
          <p className='text-3xl font-bold leading-8 xl:text-4xl'>$125.00</p>
          <p className='bg-black text-white font-semibold px-2.5 py-1 rounded-lg text-sm'>50%</p>
        </div>
        <s className='text-[#68707d] xl:text-lg'>$250.00</s>
      </div>
    </div>
  )
}

const Overlay = ({ visibility, isDesktop, overlayShowImg, setOverlayShowImg, setVisibility }) => {
  return (
    <AnimatePresence>
      {visibility && (
        <>
          <motion.div className={`${isDesktop ? "bg-black/75" : "bg-black/50"} fixed inset-0 z-60`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            />

            {isDesktop && (
              <motion.div className='absolute w-full h-[100vh] inset-0 flex items-center justify-center z-70'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className='flex flex-col items-center gap-12 relative'>
                  <AnimatePresence mode='wait'>
                    <motion.div key={overlayShowImg} className='xl:w-110 xl:h-110 md:w-75 md:h-75 lg:w-92.5 lg:h-92.5 rounded-2xl overflow-hidden hover:cursor-pointer' onClick={() => setVisibility(1)}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img src={images[overlayShowImg]} alt="" />
                    </motion.div>
                  </AnimatePresence>
                  <div className='flex flex-row items-center justify-evenly w-full lg:px-2 2xl:px-4'>
                    {images.map((i, index) => (
                      <div className={`${overlayShowImg == index ? "border-[2.5px]" : "border-none"} border-[#ff7d1a] relative xl:w-20 xl:h-20 md:w-15 md:h-15 lg:w-17.5 lg:h-17.5 rounded-2xl overflow-hidden transition hover:cursor-pointer`} onClick={() => setOverlayShowImg(index)}>
                        <img src={i} alt="" className=''/>
                        <AnimatePresence>
                          {overlayShowImg == index && (
                            <motion.div className='absolute inset-0 bg-white/60 z-60'
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.3 }}
                            />
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                  <button className='absolute top-[35%] -left-6 lg:-left-8 w-10 h-10 lg:w-14 lg:h-12 xl:w-14 lg:h-14 flex items-center justify-center bg-white rounded-full hover:cursor-pointer group' onClick={() => setOverlayShowImg(p => p == 0 ? 3 : p - 1)}>
                    <LeftIcon className='-ml-1 h-3 lg:h-4 xl:h-5 group-hover:text-[#ff7d1a] transition' />
                  </button>
                  <button className='absolute top-[35%] -right-6 lg:-right-8 w-10 h-10 lg:w-14 lg:h-12 xl:w-14 lg:h-14 flex items-center justify-center bg-white rounded-full hover:cursor-pointer group' onClick={() => setOverlayShowImg(p => p == 3 ? 0 : p + 1)}>
                    <RightIcon className='-mr-1 h-3 lg:h-4 xl:h-5 group-hover:text-[#ff7d1a] transition' />
                  </button>
                  <button className='absolute -top-10 right-1 hover:cursor-pointer group' onClick={() => setVisibility(0)}>
                    <CloseIcon className='w-5 h-5 lg:w-6 lg:h-6 text-gray-500 transition-colors duration-200 group-hover:text-[#ff7d1a]'/>
                  </button>
                </div>
              </motion.div>
            )}
        </>
      )}
    </AnimatePresence>
  )
}

const QuantitySelect = ({ temp, setTemp, handleAdd }) => {
  return (
    <div className='flex flex-col p-4 gap-5 md:grid md:grid-cols-[45%_1fr] lg:grid-cols-[35%_1fr]'>
      <div className='flex flex-row bg-[#f7f8fd] p-4 px-6 justify-between items-center rounded-lg'>
        <button onClick={() => setTemp(p => p == 0 ? 0 : p - 1)} className='group'>
          <MinusIcon className='w-4 h-2 text-[#ff7d1a] group-hover:text-[#ffb276] group-hover:cursor-pointer transition' />
        </button>
        <p className='font-bold text-lg'>{temp}</p>
        <button onClick={() => setTemp(p => p + 1)} className='group'>
          <PlusIcon className='w-4 h-4 text-[#ff7d1a] group-hover:text-[#ffb276] group-hover:cursor-pointer transition' />
        </button>
      </div>
      <button className='bg-[#ff7d1a] text-black flex items-center justify-center gap-4 py-4 rounded-lg hover:cursor-pointer hover:bg-[#ffb276] transition' onClick={() => handleAdd()}>
        <CartIcon className='w-6 h-6'/>
        <p className='font-bold text-lg md:text-base lg:text-lg'>Add to cart</p>
      </button>
    </div>
  )
}

const CartOverlay = ({ cartVisibility, quantity, setQuantity, handleCheckout }) => {
  return (
    <AnimatePresence>
      {cartVisibility && (
        <motion.div className='absolute top-18 bg-white flex flex-col bg-white z-55 left-2 right-2 md:left-85 lg:left-150 xl:left-255 md:right-20 md:top-25 rounded-lg h-[245px] shadow-[0px_10px_22px_0px_rgba(0,_0,_0,_0.35)]'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className='font-bold border-b border-[#b6bcc8] p-4'>
            <p>Cart</p>
          </div>
          <AnimatePresence mode='wait'>
            {quantity == 0 ? (
              <motion.div key={quantity} className='w-full flex justify-center h-full items-center'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <p className='text-[#68707d] mb-5'>Your cart is empty.</p>
              </motion.div>
            ) : (
              <motion.div key={quantity} className='p-5 flex flex-col gap-8 pb-8'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <div className='flex flex-row justify-between items-center w-full'>
                  <div className='flex flex-row gap-4 w-full'>
                    <div className='w-12 h-12 overflow-hidden rounded-lg'>
                      <img src={img1Thumb} alt="" />
                    </div>
                    <div className='flex flex-col'>
                      <p className='text-[#68707d]'>Fall Limited Edition Sneakers</p>
                      <div className='flex flex-row gap-2'>
                        <p className='text-[#68707d]'>$125.00 x {quantity}</p>
                        <p className='font-bold'>${(quantity*125).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div onClick={() => setQuantity(0)}>
                    <img src={deleteIcon} alt="" />
                  </div>
                </div>
                <button className='bg-[#ff7d1a] text-black font-bold flex items-center justify-center gap-4 py-4 rounded-lg hover:cursor-pointer hover:bg-[#ffb276] transition' onClick={() => handleCheckout()}>
                  Checkout
                </button>
              </motion.div>

            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const Mainpage = ({ setVisibility, setCartVisibility, quantity, setQuantity, cartVisibility, showImg, setShowImg, visibility, temp, setTemp, handleAdd, handleCheckout, isMobile, isDesktop, overlayShowImg, setOverlayShowImg }) => {
 return (
  <motion.div
    key={location.pathname}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.2 }}
    className='md:px-14 xl:px-28'
  >
    <Header setVisibility={setVisibility} setCartVisibility={setCartVisibility} isMobile={isMobile} isDesktop={isDesktop}/>
    <div className='md:grid md:grid-cols-2 md:grid-rows-1 xl:p-8 md:mt-8 lg:mt-12 md:items-center xl:gap-12 xl:mr-20'>
      <CartOverlay quantity={quantity} setQuantity={setQuantity} cartVisibility={cartVisibility} handleCheckout={handleCheckout} />
      {isMobile && (
        <>
          <ImageContainerMobile showImg={showImg} setShowImg={setShowImg} />
          <Sidebar visibility={visibility} setVisibility={setVisibility} />
        </>
      )}
      {isDesktop && (
        <ImageContainerDesktop showImg={showImg} setShowImg={setShowImg} setVisibility={setVisibility}/>
      )}
      <Overlay visibility={visibility} isDesktop={isDesktop} overlayShowImg={overlayShowImg} setOverlayShowImg={setOverlayShowImg} setVisibility={setVisibility} />
      <div>
        <MainSection />
        <QuantitySelect temp={temp} setTemp={setTemp} handleAdd={handleAdd} />
      </div>
    </div>
  </motion.div>
 )
}

function App() {
  const [showImg, setShowImg] = useState(0)
  const [temp, setTemp] = useState(0)
  const [quantity, setQuantity] = useState(0)
  const [visibility, setVisibility] = useState(0)
  const [cartVisibility, setCartVisibility] = useState(0)
  const [overlayShowImg, setOverlayShowImg] = useState(0)

  const isDesktop = useMediaQuery({ query: '(min-width: 768px)' });
  const isMobile = useMediaQuery({ query: '(max-width: 767px)' });

  const navigate = useNavigate()

  const handleCheckout = () => {
    navigate('/checkout')
  }

  const handleAdd = () => {
    setQuantity(temp)
    setTemp(0)
    setCartVisibility(1)
    setTimeout(() => {
      setCartVisibility(0)
    }, 5000);
  }

  console.log(temp, quantity)

  return (
    <div className='font-[Kumbh_Sans] relative min-w-[375px] w-full overflow-x-clip'>
      <AnimatePresence mode='wait'>
        <Routes location={location} key={location.pathname}>
         <Route path='/frontend-mentor-ecommerce' element={<Mainpage setVisibility={setVisibility} setCartVisibility={setCartVisibility} quantity={quantity} setQuantity={setQuantity} cartVisibility={cartVisibility} showImg={showImg} setShowImg={setShowImg} visibility={visibility} temp={temp} setTemp={setTemp} handleAdd={handleAdd} handleCheckout={handleCheckout} isMobile={isMobile} isDesktop={isDesktop} setOverlayShowImg={setOverlayShowImg} overlayShowImg={overlayShowImg}/>} ></Route> 
         <Route path='/checkout' element={<div>Hi at checkout</div>}></Route>
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App
