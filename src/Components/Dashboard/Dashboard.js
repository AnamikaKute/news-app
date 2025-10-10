import './Dashboard.css'
function Dashboard() {
    return (
        <div className="mainSectionOfHomeScreen">
            
            <div className='headerSection'>
                <div className='currentDate'>
                    <div className='dateToday'>October 9, 2025</div>
                    <div className='e-paper'>e-Paper</div>
                </div>
                <div>
                    <div className='titleOfNewsApp'>THE HINDU</div>
                </div>
                <div>
                    <div>LOGIN<i class="fa fa-user-o" aria-hidden="true"></i></div>
                    <div>
                        <div>e-Books</div>
                        <div> <button className='subscribeButton'>SUBSCRIBE</button></div>

                    </div>
                </div>
                
            </div>
            <div className='homeScreenMenuBar'>
                <div className='iconSection'>
                      <div><i class="fa fa-bars" aria-hidden="true"></i></div>
                        <div><i class="fa fa-search" aria-hidden="true"></i></div>
                          <div>Search</div>
                </div>
                <div className='categoriesOfNews'>
                    <div className='categoryType'>India </div>
                    <div className='categoryType'>Health</div>
                    <div className='categoryType'>Politics</div>
                    <div className='categoryType'>Economics  </div>
                    <div className='categoryType'>Technology</div>
                    <div className='categoryType'>Sports</div>
                    <div className='categoryType'>Business</div>

                </div>

            </div>
            <div>
                <div>
                    
                </div>
            </div>
        </div>
    )
}
export default Dashboard;