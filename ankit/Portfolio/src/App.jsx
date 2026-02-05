import React from 'react'
import Page1 from './assets/components/page1/Page1';
import Page2 from './assets/components/page2/page2';
import Experience from './assets/components/page2/Experience';
import Footer from './assets/components/page2/footer';
import Contactfrm from './assets/components/page2/Contactfrm';

const App = () => {
  return (
    <div>
    <Page1 />
    <Page2 />
    <Experience/>
    <Contactfrm/>
    <Footer />
    </div>
  )
}

export default App