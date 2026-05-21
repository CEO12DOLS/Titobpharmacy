 //PHARMACY 1//
       const pharmacy1 = [
            { id: 26, name: 'Nutrition Shake', image: '/images/Image1.jpg' },
            { id: 27, name: 'Centrum For Men', image: '/images/Image2.jpg' },
            { id: 28, name: 'Re-vive', image: '/images/Image3.jpg' },
            { id: 29, name: 'One A Day', image: '/images/Image4.jpg' },
            { id: 30, name: 'Centrum For Women', image: '/images/Image5.jpg' },
        ];

         //PHARMACY 2//
       const pharmacy2 = [
            { id: 31, name: 'Apple Cider Vinegar', image: '/images/Image6.jpg' },
            { id: 32, name: 'Omron Blood Pressure Checker', image: '/images/Image7.jpg' },
            { id: 33, name: 'Super Collagen', image: '/images/Image8.jpg' },
            { id: 34, name: 'Iron Supplement', image: '/images/Image9.jpg' },
            { id: 35, name: 'Nature Bounty Gummies', image: '/images/Image10.jpg' },
        ];

         //PHARMACY 3//
       const pharmacy3 = [
            { id: 36, name: 'Seba Med Gentle Wash', image: '/images/Image11.jpg' },
            { id: 37, name: 'Beauty Sure Advanced Collagen', image: '/images/Image12.jpg' },
            { id: 38, name: 'Digital Thermometer', image: '/images/Image13.jpg' },
            { id: 39, name: 'Mega Calcium', image: '/images/Image14.jpg' },
            { id: 40, name: 'Capsules', image: '/images/Image15.jpg' },
        ];

         //PHARMACY 4//
       const pharmacy4 = [
            { id: 41, name: 'Forever Aloe', image: '/images/Image16.jpg' },
            { id: 42, name: 'Omron Blood Pressure Checker', image: '/images/Image17.jpg' },
            { id: 43, name: 'Seba Med Cleansing Bar', image: '/images/Image18.jpg' },
            { id: 44, name: 'SAFI', image: '/images/Image19.jpg' },
            { id: 45, name: 'Gluta White Sparkle', image: '/images/Image20.jpg' },
        ];

        //PHARMACY 5
        const pharmacy5 = [
            { id: 41, name: 'Vigo Cap', image: '/images/Image21.jpg' },
            { id: 42, name: 'Pure Evening Primrose Oil', image: '/images/Image22.jpg' },
            { id: 43, name: 'Seba Med', image: '/images/Image23.jpg' },
            { id: 44, name: 'Daynce Collagen Gummies', image: '/images/Image24.jpg' },
            { id: 45, name: 'Daynce Collagen Gummies', image: '/images/Image25.jpg' },
        ];

        //PHARMACY 6
        const pharmacy6 = [
            { id: 41, name: 'Seba Med Body Lotion', image: '/images/Image26.jpg' },
            { id: 42, name: 'Tena Dry Comfort', image: '/images/Image27.jpg' },
            { id: 43, name: '30Day Beauty Secret', image: '/images/Image28.jpg' },
            { id: 44, name: 'Kirkland Almond', image: '/images/Image29.jpg' },
            { id: 45, name: 'Immun Active', image: '/images/Image30.jpg' },
        ];


         // --- JavaScript Rendering Logic ---
         /**
         * Renders the smaller product cards for "Pharmacy 1"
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
         * Renders the smaller product cards for "Pharmacy 2"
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
         * Renders the smaller product cards for "Pharmacy 3"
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
         * Renders the smaller product cards for "Pharmacy 4"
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
         * Renders the smaller product cards for "Pharmacy 5"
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
         * Renders the smaller product cards for "Pharmacy 5"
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

        
        document.addEventListener('DOMContentLoaded', () => {
          //Pharmacy 1
            const pharmacy1Container = document.getElementById('pharmacy1-container');

            //Pharmacy 2
            const pharmacy2Container = document.getElementById('pharmacy2-container');

            //Pharmacy 3
            const pharmacy3Container = document.getElementById('pharmacy3-container');

            //Pharmacy 4
            const pharmacy4Container = document.getElementById('pharmacy4-container');

            //Pharmacy 5
            const pharmacy5Container = document.getElementById('pharmacy5-container');

            //Pharmacy 6
            const pharmacy6Container = document.getElementById('pharmacy6-container');




             // Render Pharmacy 1
            pharmacy1Container.innerHTML = pharmacy1.map(renderProductCard).join('');

            // Render Pharmacy 2
            pharmacy2Container.innerHTML = pharmacy2.map(renderProductCard).join('');

             // Render Pharmacy 3
            pharmacy3Container.innerHTML = pharmacy3.map(renderProductCard).join('');

             // Render Pharmacy 4
            pharmacy4Container.innerHTML = pharmacy4.map(renderProductCard).join('');

             // Render Pharmacy 5
            pharmacy5Container.innerHTML = pharmacy5.map(renderProductCard).join('');

             // Render Pharmacy 6
            pharmacy6Container.innerHTML = pharmacy6.map(renderProductCard).join('');
        })