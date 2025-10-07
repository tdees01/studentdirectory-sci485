import { useState } from 'react'
import { providers, categories, heroText } from '/src/data.js'
import Header from '/src/components/Header.jsx'
import ServiceCard from '/src/components/ServiceCard.jsx'
import ProviderCard from '/src/components/ProviderCard.jsx'
import ContactForm from '/src/components/ContactForm.jsx'
import Hero from '/src/components/Hero.jsx'
import Footer from '/src/components/Footer.jsx'


function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedProvider, setSelectedProvider] = useState(null)
  const [formVisible, setFormVisible] = useState(false)
  
  const handleContactClick = (provider) => {
    console.log('Contact button clicked for:', provider.name)
    setSelectedProvider(provider)
    setFormVisible(true)
  }
  const handleCloseClick = () => {
    setSelectedProvider(null)
    setFormVisible(false)
  }

  console.log('searchTerm in App:', searchTerm)

  return (
    <>
      <Header onSearch={setSearchTerm} />
      <Hero title={heroText.title} subtitle={heroText.subtitle} />
      <h2 style={{textAlign: 'center', marginTop: '90px'}}>Categories</h2>
      {categories.map(category => ( 
        <ServiceCard 
          key={category.name}
          category={category}
          onClick={() => setSelectedCategory(category.name)} 
        />
        ))}
      <h2 style={{textAlign: 'center'}}>Providers</h2>
      {providers
      .filter(provider => (selectedCategory == 'All' || provider.category === selectedCategory) && provider.category.toLowerCase().includes(searchTerm.toLowerCase()))
      .map(provider => (
      <ProviderCard key={provider.id} provider={provider} onContact={handleContactClick} />))}
      {selectedProvider && formVisible && (<ContactForm provider={selectedProvider} onClose={handleCloseClick}/>)}
      <Footer></Footer>
    </>
  )
}
export default App
