import React from 'react'
import { newsArticles } from '../data/navigation'
import NewsCard from '../Newspages/NewsCard'
import Sidebar from '../Newspages/Sidebar'
import Hero from '../Newspages/Hero'
import Layout from '../layout/Layout'

export default function News() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <Hero
      />

      <Layout>
        <div className="py-12 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* News Grid Area */}
            <div className="lg:col-span-2">
              <div className="grid-system">
                {newsArticles.map((article, index) => {
                  const pos = index % 10;
                  // Light overlay cards: positions 0, 5, 10, 15, etc. (every 10n)
                  const isLightOverlay = pos === 0 || pos === 5;

                  return (
                    <NewsCard 
                      key={article.id} 
                      article={article} 
                      lightOverlay={isLightOverlay} 
                    />
                  )
                })}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <Sidebar />
              </div>
            </div>

          </div>
        </div>
      </Layout>
    </div>
  )
}