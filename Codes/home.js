//JS FOR IMAGE SLIDER

const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,
  
  //fade effect
  effect: 'fade',
  fadeEffect: {
    crossFade: true,
  },

  // If we need pagination
  loop: true,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },

  //Autoplay
  loop: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction:
    false,
  }
});


//FOR PRODUCTS
 // --- Mock Data ---
       
       //NEW ARRIVALS//
       const newArrivals = [
            { id: 1, name: 'Nutritional Shake', image: '/images/Image1.jpg'},
            { id: 2, name: 'Centrum Men', image: '/images/Image2.jpg' },
            { id: 3, name: 'Re-vive capsule', image: '/images/Image3.jpg' },
            { id: 4, name: 'One A Day', image: '/images/Image4.jpg' },
            { id: 5, name: 'Centrum Women', image: '/images/Image5.jpg' },
        ];


        //TRENDING//
         const trending = [
            { id: 6, name: 'Apple Cidar Vinegar', image: '/images/Image6.jpg' },
            { id: 7, name: 'OMRON', image: '/images/Image7.jpg' },
            { id: 8, name: 'Super Collagen', image: '/images/Image8.jpg' },
            { id: 9, name: 'Tothema', image: '/images/Image9.jpg' },
            { id: 10, name: 'Natures Bounty', image: '/images/Image10.jpg' },
        ];


         //BEST SELLERS//
         const bestSellers = [
            { id: 11, name: 'Seba Med Gentle Wash', image: '/images/Image11.jpg' },
            { id: 12, name: 'Advanced Collagen', image: '/images/Image12.jpg' },
            { id: 13, name: 'Temperature Checker', image: '/images/Image13.jpg' },
            { id: 14, name: 'Calcium Booster', image: '/images/Image14.jpg' },
            { id: 15, name: 'Manix Capsules', image: '/images/Image15.jpg' },
        ];

        //PRODUCT//
         const product = [
            { id: 16, title: 'Omron', label: 'Omron', image: '/images/Image7.jpg', productTitle: '' },
            { id: 17, title: 'Revive', label: 'Re-vive', image: '/images/Image3.jpg', productTitle: '' },
            { id: 18, title: 'No Aluminium Salt', label: 'No Aluminium Salt', image: '/images/Image16.jpg', productTitle: '' },
            { id: 19, title: 'Blood Pressure Monitor', label: 'Blood Pressure Monitor', image: '/images/Image17.jpg', productTitle: '' },
            { id: 20, title: 'Nutrition Shake', label: 'Nutrition Shake', image: '/images/Image1.jpg', productTitle: '' },
        ];

        //PRODUCT1//
         const product1 = [
            { id: 21, title: 'SAFI', label: 'SAFI', image: '/images/Image19.jpg', productTitle: '' },
            { id: 22, title: 'Super Collagen', label: 'Super Collagen', image: '/images/Image8.jpg', productTitle: '' },
            { id: 23, title: 'Primrose Oil', label: 'Primrose Oil', image: '/images/Image22.jpg', productTitle: '' },
            { id: 24, title: 'Digital Thermometer', label: 'Digital Thermometer', image: '/images/Image13.jpg', productTitle: '' },
            { id: 25, title: 'Collagen Gummies', label: 'Collagen Gummies', image: '/images/Image25.jpg', productTitle: '' },
        ];
      

        
        // --- JavaScript Rendering Logic ---
         /**
         * Renders the smaller product cards for "New Arrivals."
         */
        function renderProductCard(data) {
            // Apply mobile-specific width and spacing classes
            const mobileCardStyle = "width: 75%;  margin-right: 1rem;";
            return `
                <div class="snap-item-mobile" style="${mobileCardStyle}">
                    <div class="card shadow-sm rounded-0 h-100 p-2 mb-3 w-100" style="border: 2px solid #333">
                        <!-- Image Area -->
                        <div class="position-relative mb-2 rounded-0 d-flex align-items-center justify-content-center" style="height: 15.7rem; width: 100%; border-bottom: 1px solid #333">
                            <img src="${data.image}" alt="${data.name}" class="img-fluid" style="height: 100%; width: 75%; object-fit: contain;">
                            
                        </div>
                        
                        <!-- Product Details -->
                        <div class="card-body p-2 d-flex flex-column justify-content-end">
                            <p class="card-text text-sm-start text-muted mb-2" style="font-size: 0.85rem;  height: 5rem; overflow: hidden; white-space: normal;">${data.name}</p>
                         
                          <!--Star icon -->
                          <div>
                        <i class= "fas fa-star" style= " color: #fffb00ff;"></i>
                        <i class= "fas fa-star" style= " color: #fffb00ff;"></i>
                        <i class= "fas fa-star" style= " color: #fffb00ff;"></i>
                        <i class= "fas fa-star" style= " color: #fffb00ff;"></i>
                        </div>
                        </div>
                            <!-- Shopping Bag Icon -->
                            <button class="btn btn-light rounded-circle p-2 shadow-sm position-absolute bottom-0 end-0 me-2 mb-2 border border-secondary-subtle" "title="Add to bag">
                                <i class="fas fa-shopping-bag" style="font-size: 0.75rem;"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }
      


         /**
         * Renders the smaller product cards for "Trending."
         */
        function renderProductCard(data) {
            // Apply mobile-specific width and spacing classes
            const mobileCardStyle = "width: 75%;  margin-right: 1rem;";
            return `
                <div class="snap-item-mobile" style="${mobileCardStyle}">
                    <div class="card shadow-sm rounded-0 h-100 p-2 mb-3 w-100" style="border: 2px solid #333">
                        <!-- Image Area -->
                        <div class="position-relative mb-2 rounded-0 d-flex align-items-center justify-content-center" style="height: 15.7rem; width: 100%; border-bottom: 1px solid #333">
                            <img src="${data.image}" alt="${data.name}" class="img-fluid" style="height: 100%; width: 75%; object-fit: contain;">
                            
                        </div>
                        
                        <!-- Product Details -->
                        <div class="card-body p-2 d-flex flex-column justify-content-end">
                            <p class="card-text text-sm-start text-muted mb-2" style="font-size: 0.85rem; height: 5rem; overflow: hidden; white-space: normal;">${data.name}</p>
                         
                          <!--Star icon -->
                          <div>
                        <i class= "fas fa-star" style= " color: #fffb00ff;"></i>
                        <i class= "fas fa-star" style= " color: #fffb00ff;"></i>
                        <i class= "fas fa-star" style= " color: #fffb00ff;"></i>
                        <i class= "fas fa-star" style= " color: #fffb00ff;"></i>
                        </div>
                            <!-- Shopping Bag Icon -->
                            <button class="btn btn-light rounded-circle p-2 shadow-sm position-absolute bottom-0 end-0 me-2 mb-2 border border-secondary-subtle" "title="Add to bag">
                                <i class="fas fa-shopping-bag" style="font-size: 0.75rem;"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }
      

        /**
         * Renders the smaller product cards for "Best Sellers."
         */
        function renderProductCard(data) {
            // Apply mobile-specific width and spacing classes
            const mobileCardStyle = "width: 75%;  margin-right: 1rem;";
            return `
                <div class="snap-item-mobile" style="${mobileCardStyle}">
                    <div class="card shadow-sm rounded-0 h-100 p-2 mb-3 w-100" style="border: 2px solid #333">
                        <!-- Image Area -->
                        <div class="position-relative mb-2 rounded-0 d-flex align-items-center justify-content-center" style="height: 15.7rem; width: 100%; border-bottom: 1px solid #333">
                            <img src="${data.image}" alt="${data.name}" class="img-fluid" style="height: 100%; width: 75%; object-fit: contain;">
                            
                        </div>
                        
                        <!-- Product Details -->
                        <div class="card-body p-2 d-flex flex-column justify-content-end">
                            <p class="card-text text-sm-start text-muted mb-2" style="font-size: 0.85rem; height: 5rem; overflow: hidden; white-space: normal;">${data.name}</p>
                         
                          <!--Star icon -->
                          <div>
                        <i class= "fas fa-star" style= " color: #fffb00ff;"></i>
                        <i class= "fas fa-star" style= " color: #fffb00ff;"></i>
                        <i class= "fas fa-star" style= " color: #fffb00ff;"></i>
                        <i class= "fas fa-star" style= " color: #fffb00ff;"></i>
                        </div>
                        </div>
                            <!-- Shopping Bag Icon -->
                            <button class="btn btn-light rounded-circle p-2 shadow-sm position-absolute bottom-0 end-0 me-2 mb-2 border border-secondary-subtle" "title="Add to bag">
                                <i class="fas fa-shopping-bag" style="font-size: 0.75rem;"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }


          /**
         * Renders the larger category cards.("PRODUCT")
         */
        function renderCategoryCard(data) {
            // Apply mobile-specific width and spacing classes
            const mobileCardStyle = "width: 75%; margin-right: 1rem;";
            return `
                <div class="snap-item-mobile" style="${mobileCardStyle}">
                    <div class="card shadow-sm rounded-4 border-0 overflow-hidden mb-3 w-100" style="height: 16rem; background-color: ${data.bgColor};">
                        <div class="card-body p-3 d-flex flex-column align-items-center justify-content-end position-relative">
                            
                            <h3 class="position-absolute top-0 start-0 p-3 fs-5 elegant-title text-secondary">${data.productTitle.split(' ')[0]}</h3>

                            <!-- Image Wrapper: Fixed size for consistent image display -->
                            <div class="d-flex align-items-center justify-content-center mb-2" style="width: 100%; height: 10rem;">
                                <img src="${data.image}" 
                                     onerror="this.onerror=null;this.src='https://placehold.co/300x400/F5E4E0/6B4E4D?text=Image+Missing';"
                                     alt="${data.title}" 
                                       class= "img-fluid" style="height: 100%; width: 75%; object-fit: contain;">
                            </div>

                            <button class="btn btn-sm btn-light border-secondary-subtle rounded-pill px-3 py-1 position-relative bottom-3" style="font-size: 0.75rem;">
                                ${data.label}
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }
        

        /**
         * Renders the larger category cards.("PRODUCT 1")
         */
        function renderCategoryCard(data) {
            // Apply mobile-specific width and spacing classes
            const mobileCardStyle = "width: 75%; margin-right: 1rem;";
            return `
                <div class="snap-item-mobile" style="${mobileCardStyle}">
                    <div class="card shadow-sm rounded-4 border-0 overflow-hidden mb-3 w-100" style="height: 16rem; background-color: ${data.bgColor};">
                        <div class="card-body p-3 d-flex flex-column align-items-center justify-content-end position-relative">
                            
                            <h3 class="position-absolute top-0 start-0 p-3 fs-5 elegant-title text-secondary">${data.productTitle.split(' ')[0]}</h3>

                            <!-- Image Wrapper: Fixed size for consistent image display -->
                            <div class="d-flex align-items-center justify-content-center mb-2" style="width: 100%; height: 10rem;">
                                <img src="${data.image}" 
                                     onerror="this.onerror=null;this.src='https://placehold.co/300x400/F5E4E0/6B4E4D?text=Image+Missing';"
                                     alt="${data.title}" 
                                       class= "img-fluid" style="height: 100%; width: 75%; object-fit: contain;">
                            </div>

                            <button class="btn btn-sm btn-light border-secondary-subtle rounded-pill px-3 py-1 position-relative bottom-3" style="font-size: 0.75rem;">
                                ${data.label}
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }
        


        document.addEventListener('DOMContentLoaded', () => {
          //New Arrivals
            const arrivalsContainer = document.getElementById('new-arrivals-container');

            //Trending
            const trendingContainer = document.getElementById('trending-container');

            //Best Sellers
            const sellersContainer = document.getElementById('best-sellers-container');

            //Product
            const productContainer = document.getElementById('product-container');

            //Product1
            const product1Container = document.getElementById('product1-container');



            
            // Render New Arrivals
            arrivalsContainer.innerHTML = newArrivals.map(renderProductCard).join('');

            //Render Trending
            trendingContainer.innerHTML = trending.map(renderProductCard).join('');

            //Render Best Sellers
            sellersContainer.innerHTML = bestSellers.map(renderProductCard).join('');

            //Render Product
            productContainer.innerHTML = product.map(renderCategoryCard).join('');

            //Render Product1
            product1Container.innerHTML = product1.map(renderCategoryCard).join('');

             });