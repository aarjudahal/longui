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
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 auto-rows-fr">
                {newsArticles.map((article, index) => {
                  const pos = index % 10;
                  // Featured cards: first and sixth
                  const colSpan = pos === 0 || pos === 5 ? "col-span-2" : "col-span-1";
                  const rowSpan = pos === 0 || pos === 5 ? "row-span-2" : "row-span-1";

                  return (
                    <div
                      key={article.id}
                      className={`${colSpan} ${rowSpan}`}
                    >
                      <NewsCard article={article} featured={pos === 0 || pos === 5} />
                    </div>
                  )
                })}
              </div>

              {/* Pagination */}
              <div className="mt-12 flex justify-center gap-2">
                <button className="px-4 py-2 bg-white border border-gray-200 rounded text-sm hover:bg-gray-50">Previous</button>
                <button className="px-4 py-2 bg-orange-500 text-white rounded text-sm font-bold">1</button>
                <button className="px-4 py-2 bg-white border border-gray-200 rounded text-sm">2</button>
                <button className="px-4 py-2 bg-white border border-gray-200 rounded text-sm">3</button>
                <button className="px-4 py-2 bg-white border border-gray-200 rounded text-sm">Next</button>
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