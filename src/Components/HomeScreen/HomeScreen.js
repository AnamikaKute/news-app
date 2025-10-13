import { useNavigate } from 'react-router-dom';
import './HomeScreen.css'
function HomeScreen() {
    const navigate = useNavigate()
    const navigateToLogin = () => {
        navigate("/login");
    }
    return (
        <div className="mainSectionOfHomeScreen">

            <div className='headerSectionOfHomeScreen'>
                <div className='currentDate'>
                    <div className='dateToday'>October 9, 2025</div>
                    <div className='e-paper'>e-Paper</div>
                </div>
                <div>
                    <div className='titleOfNewsApp'>THE HINDU</div>
                </div>
                <div>
                    <div><button onClick={navigateToLogin} className='loginButtonOfHomeScreen'>LOGIN</button><i class="fa fa-user-o" aria-hidden="true"></i></div>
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
            <div className='homeScreenNewsSection'>
                <div>
                    <div>Premium</div>
                    <div>Homai Vyarawalla: the Indian lady of the lens
                        P.S. Niranjana</div>
                    <div>No Kohli, no Rohit, no problem...the next-gen is here to take guard
                        R. Kaushik</div>
                    <div>Great Nicobar revives the issue of nature’s legal rights
                        Anwar Sadat</div>
                    <div>Just four mutations help naked mole rats fix DNA and live longer
                        The Hindu Bureau</div>
                    <div>Balancing faith and politics
                        U. Hiran</div>
                </div>
                <div>
                    <div className='circleBlinker'><a href=''></a><i class="fa fa-circle" aria-hidden="true"></i> LIVE </div>
                    <div>Israel-Hamas ceasefire LIVE: Israeli military says it has received all 20 living hostages</div>
                    <div>UN humanitarian chief says failure not an option ahead of Gaza summit in Cairo
                        The Hindu Bureau</div>
                    <div><img src='https://th-i.thgim.com/public/incoming/u5apak/article70157689.ece/alternates/LANDSCAPE_960/Israel_Palestinians_Gaza_Trump_24566.jpg' className='imageSection'/></div>
                    <div></div>
                    <div></div>

                </div>
                <div>
                    <div>Latest News</div>
                    <div>Bomb threat prompts search of century-old Mullaperiyar dam</div>
                    <div>Arundhati Roy book: Kerala HC dismisses PIL seeking stay on sale over cover photo showing her smoking</div>
                    <div>1 hour ago - India
                        Former IAS officer Kannan Gopinathan joins Congress</div>
                    <div>Tamil Nadu government completely revokes licence of adulterated cough syrup firm, shuts down company</div>

                </div>

            </div>
        </div>
    )
}
export default HomeScreen;