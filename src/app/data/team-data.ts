import { Team } from '../models/team.models';

export const INITIAL_TEAMS: Team[] = [

    // =====================================================
    // 1. PANDA
    // =====================================================
    {
        id: 'panda',
        name: 'Panda',
        leads: [
            { id: 'p1', role: 'Product Manager', name: 'Satya kalyanappu' },
            { id: 'p2', role: 'Product Owner', name: 'James Owens' },
            { id: 'p3', role: 'Tech Lead', name: 'Vaibhav Khakare' },
            { id: 'p4', role: 'QA Lead', name: 'Jitendra Mohntey' }
        ],
        members: [
            { id: 'p5', name: 'Akshay Khairnar', resource: 'Nitor', group: 'Dev' },
            { id: 'p6', name: 'Onkar Koli', resource: 'Nitor', group: 'Dev' },
            { id: 'p7', name: 'Sonali Ambule', resource: 'Nitor', group: 'Dev' },
            { id: 'p8', name: 'Rajas Bhide', resource: 'Nitor', group: 'Dev' },
            { id: 'p9', name: 'Vaibhav Khakare', resource: 'Gordian', group: 'Dev' },
            { id: 'p10', name: 'Jitendra Mohntey', resource: 'UST', group: 'QA' },
            { id: 'p11', name: 'Sharjul Mohidden', resource: 'Gordian', group: 'QA' }
        ]
    },

    // =====================================================
    // 2. AVENGER
    // =====================================================
    {
        id: 'avenger',
        name: 'Avenger',
        leads: [
            { id: 'a1', role: 'Product Manager', name: 'Satya Kalyanapu' },
            { id: 'a2', role: 'Product Owner', name: 'James Owens' },
            { id: 'a3', role: 'Tech Lead', name: 'Ashish Kumbhar' }
        ],
        members: [
            { id: 'a4', name: 'Ajit Kulkarni', resource: 'Nitor', group: 'Dev' },
            { id: 'a5', name: 'Ashish Kumbhar', resource: 'UST', group: 'Dev' },
            { id: 'a6', name: 'Sudhir Kalikate', resource: 'UST', group: 'Dev' },
            { id: 'a7', name: 'Anupam B', resource: 'InApp', group: 'Dev' },
            { id: 'a8', name: 'Liji Lalu', resource: 'InApp', group: 'Dev' },
            { id: 'a9', name: 'Sapna Patil', resource: 'Nitor', group: 'QA' },
            { id: 'a10', name: 'Ashwini Hallikeri', resource: 'Marlabs', group: 'QA' }
        ]
    },

    // =====================================================
    // 3. APOLLO
    // =====================================================
    {
        id: 'apollo',
        name: 'Apollo',
        leads: [
            { id: 'ap1', role: 'Product Manager', name: 'Bharaj, Jitika' },
            { id: 'ap2', role: 'Product Owner', name: 'Tanner, Katherine' },
            { id: 'ap3', role: 'Tech Lead', name: 'Dhokte, Paresh' },
            { id: 'ap4', role: 'QA Lead', name: 'Borra, Nagavani' }
        ],
        members: [
            { id: 'ap5', name: 'Dhokte, Paresh', resource: 'Gordian', group: 'Dev' },
            { id: 'ap5', name: 'Naydonov, Yegor', resource: 'Gordian', group: 'Dev' },
            { id: 'ap7', name: 'Chaudhari, Gaurav', resource: 'Nitor', group: 'Dev' },
            { id: 'ap8', name: 'Choundiye, Rohan', resource: 'Nitor', group: 'Dev' },
            { id: 'ap9', name: 'Rakesh, Salunkhe', resource: 'Nitor', group: 'Dev', title: 'till mid of January 2027' },
            { id: 'ap9', name: 'Borra, Nagavani', resource: 'Gordian', group: 'QA' },
            { id: 'ap10', name: 'Morkal, Ashvini', resource: 'Vendor', group: 'QA' },
            { id: 'ap11', name: 'Bhoomika, Watane', resource: 'Vendor', group: 'QA' }
        ]
    },

    // =====================================================
    // 4. PATHFINDER
    // =====================================================
    {
        id: 'pathfinder',
        name: 'Pathfinder',
        leads: [
            { id: 'pf1', role: 'Product Manager', name: 'Kiran Rachmalla' },
            { id: 'pf2', role: 'Product Owner', name: 'Ariel Garraway' },
            { id: 'pf3', role: 'Tech Lead', name: 'Sourivanh Theuambounmy' },  
            { id: 'pf4', role: 'QA Lead', name: 'Merlin Soumi' }
        ],
        members: [
            { id: 'pf5', name: 'Pritesh Chaudhari', resource: 'Nitor', group: 'Dev' },
            { id: 'pf6', name: 'Swapnali Sabale', resource: 'Nitor', group: 'Dev' },
            { id: 'pf7', name: 'Emmanuel Opoku', resource: 'Gordian', group: 'Dev' },
            { id: 'pf8', name: 'Sourivanh Theuambounmy', resource: 'Gordian', group: 'Dev' },
            { id: 'pf9', name: 'Stephen', resource: 'Gordian', group: 'Dev' },
            { id: 'pf10', name: 'Ganesh Godase', resource: 'Nitor', group: 'QA' },
            { id: 'pf11', name: 'Merlin Soumi', resource: 'Gordian', group: 'QA' }
        ]
    },

    // =====================================================
    // 5. TEAMFIRE
    // =====================================================
    {
        id: 'teamfire',
        name: 'TeamFire',
        leads: [
            { id: 'tf1', role: 'Product Manager', name: 'Kiran Rachmalla' },
            { id: 'tf2', role: 'Product Owner', name: 'Ariel Garraway' },
            { id: 'tf3', role: 'Tech Lead', name: 'Raja Yenugu' },  
            { id: 'tf4', role: 'QA Lead', name: 'Rekha Balla' }
        ],
        members: [
            { id: 'tf5', name: 'Tushar Badakh', resource: 'Nitor', group: 'Dev' },
            { id: 'tf6', name: 'Pranita Chavan', resource: 'Nitor', group: 'Dev' },
            { id: 'tf7', name: 'Ramaswamy Velmurgan', resource: 'InApp', group: 'Web Dev' },
            { id: 'tf8', name: 'Pranay Kharsamble', resource: 'Nitor', group: 'Dev', title: '(On Site)' },
            { id: 'tf9', name: 'Amalan Murugesan', resource: 'Gordian', group: 'Scrum Master', title: '(Scrum Master)' },
            { id: 'tf10', name: 'Hal Walters', resource: 'Gordian', group: 'Dev' },
            { id: 'tf11', name: 'Sanket Dudhe', resource: 'Vendor', group: 'QA' },
            { id: 'tf12', name: 'Gokulnath Balamuqund', resource: 'Vendor', group: 'QA' },
            { id: 'tf13', name: 'Rekha Balla', resource: 'Gordian', group: 'QA' },
            { id: 'tf14', name: 'Monica Patil', resource: 'Nitor', group: 'QA' }
        ]
    },

    // =====================================================
    // 6. SIGHTLINES TEAM
    // =====================================================
    {
        id: 'sightlines',
        name: 'Sightlines Team',
        leads: [
            { id: 'sl1', role: 'Product Manager', name: 'Coulter Christopher' },
            { id: 'sl2', role: 'Product Owner', name: 'Komala Krishnamurthy' },
            { id: 'sl3', role: 'Tech Lead', name: 'Subhasish Paul' },
            { id: 'sl4', role: 'QA Lead', name: 'Arti Shinde' }
        ],
        members: [
            { id: 'sl5', name: 'Cullen Satterfield', resource: 'Gordian', group: 'Dev' },
            { id: 'sl6', name: 'Usha Pulipati', resource: 'Gordian', group: 'Dev' },
            { id: 'sl7', name: 'Subhasish Paul', resource: 'Gordian', group: 'Dev', title: 'Tech Lead' },
            { id: 'sl8', name: 'Amit Pawade', resource: 'Nitor', group: 'Dev' },
            { id: 'sl9', name: 'Nitin Jadhav', resource: 'Nitor', group: 'Dev' },
            { id: 'sl10', name: 'Arti Shinde', resource: 'Nitor', group: 'QA' },
            { id: 'sl11', name: 'Amit Sakhare', resource: 'Nitor', group: 'QA' }
        ]
    },

    // =====================================================
    // 7. SAMURAI
    // =====================================================
    {
        id: 'samurai',
        name: 'Samurai',
        leads: [
            { id: 'sm1', role: 'Product Manager', name: 'Laura Mays' },
            { id: 'sm2', role: 'Product Owner', name: 'Sharon Clanton' },
            { id: 'sm3', role: 'Tech Lead', name: 'Srini Narla' }
        ],
        members: [
            { id: 'sm4', name: 'Pratik Balkunde', resource: 'Nitor', group: 'Dev' },
            { id: 'sm5', name: 'Swapnil Sawalakhe', resource: 'Nitor', group: 'Dev' },
            { id: 'sm13', name: 'Parag Tarankanthiwa', resource: 'Nitor', group: 'QA' },
            { id: 'sm6', name: 'Srini Narla', resource: 'Gordian', group: 'Dev' },
            { id: 'sm7', name: 'Carrie Fleming', resource: 'Gordian', group: 'Dev' },
            { id: 'sm8', name: 'Andy Phan', resource: 'Gordian', group: 'Dev' },
            { id: 'sm9', name: 'Mathew Thachireth', resource: 'InApp', group: 'Dev' },
            { id: 'sm10', name: 'Jayakrishnan M.', resource: 'InApp', group: 'Dev' },
            { id: 'sm11', name: 'Akshaylal S.', resource: 'InApp', group: 'Dev' },
            { id: 'sm12', name: 'Onkar Joshi', resource: 'UST', group: 'QA', title: 'Will join in December from Apollo' },
        ]
    },

    // =====================================================
    // 8. E-GORDIAN
    // =====================================================
    {
        id: 'e-gordian',
        name: 'E-Gordian',
        leads: [
            { id: 'eg3', name: 'Kevin Wood', role: 'Product Manager' },
            { id: 'eg4', name: 'Katherine Tanner', role: 'Product Owner' },
            { id: 'eg5', name: 'Kevin Wood', role: 'Tech Lead' },
            { id: 'eg6', name: 'Nikhil Deshmukh', role: 'QA Lead' }
        ],
        members: [
            { id: 'eg1', name: 'Nikhil Deshmukh', resource: 'Nitor', group: 'QA' },
            { id: 'eg2', name: 'Vivek Mapare', resource: 'Gordian', group: 'Dev' },
            { id: 'eg4', name: 'Soumya P', resource: 'Vendor', group: 'Dev' },
            { id: 'eg5', name: 'Mithun Dave', resource: 'Nitor', group: 'Dev' },
        ]
    },

    // =====================================================
    // 9. FIREFIGHTERS
    // =====================================================
    {
        id: 'firefighters',
        name: 'FireFighters',
        leads: [
            { id: 'ff1', role: 'Product Manager', name: 'Wood, Kevin' },
            { id: 'ff2', role: 'Product Owner', name: 'Tanner, Katherine' },
            { id: 'ff3', role: 'Tech Lead', name: 'Mapare, Vivek' },
            { id: 'ff4', role: 'QA Lead', name: 'Deshmukh, Nikhil' }
        ],
        members: [
            { id: 'ff5', name: 'Wood Kevin', resource: 'Gordian', group: 'Dev' },
            { id: 'ff6', name: 'Mapare Vivek', resource: 'Gordian', group: 'Dev' },
            { id: 'ff7', name: 'Phillips Kristina', resource: 'Gordian', group: 'Dev' },
            { id: 'ff8', name: 'Hoskins Ken', resource: 'Gordian', group: 'Dev' },
            { id: 'ff10', name: 'Kameron Kutz', resource: 'Gordian', group: 'Dev' },
            { id: 'ff11', name: 'P, Soumya', resource: 'Vendor', group: 'Dev' },
            { id: 'ff12', name: 'Dave Mithun', resource: 'Nitor', group: 'Dev' },
            { id: 'ff13', name: 'Deshmukh, Nikhil', resource: 'Nitor', group: 'QA' },
            { id: 'ff14', name: 'Shubham khot', resource: 'InApp', group: 'QA' }
        ]
    },

    // =====================================================
    // 10. BDR / SMARTSHEETS
    // =====================================================
    {
        id: 'bdr-smartsheets',
        name: 'BDR/Smartsheets',
        leads: [
            { id: 'bdr1', role: 'Product Manager', name: 'Heffner, Will' },
            { id: 'bdr2', role: 'Product Owner', name: 'Jones, Chris' },
            { id: 'bdr3', role: 'Tech Lead', name: 'Hoskin, Ken' }
        ],
        members: [
            { id: 'bdr4', name: 'Balasaheb Patil', resource: 'Nitor', group: 'Dev' },
            { id: 'bdr5', name: 'Vemupalli Sudha', resource: 'Vendor', group: 'Dev' },
            { id: 'bdr6', name: 'Poojari Vasu', resource: 'Vendor', group: 'Dev' },
            { id: 'bdr7', name: 'CKM Sanjay', resource: 'Vendor', group: 'Dev' },
            { id: 'bdr8', name: 'Heffner Will', resource: 'Gordian', group: 'Dev' },
            { id: 'bdr9', name: 'Hoskin Ken', resource: 'Gordian', group: 'Dev' }
        ]
    },

    // =====================================================
    // 11. DATA STEWARDSHIP TEAM
    // =====================================================
    {
        id: 'data-stewardship',
        name: 'Data Stewardship Team',
        leads: [
            { id: 'ds1', role: 'Product Manager', name: 'Kathleen Queen' },
            { id: 'ds2', role: 'Tech Lead', name: 'Chris Jones' }
        ],
        members: [
            { id: 'ds3', name: 'Akshay Bhavsar', resource: 'Nitor', group: 'Dev' }
        ]
    },

    // =====================================================
    // 12. VFA ORACLE DBA
    // =====================================================
    {
        id: 'vfa-oracle-dba',
        name: 'VFA Oracle DBA',
        leads: [
            { id: 'od1', role: 'Product Manager', name: 'Duncan' },
            { id: 'od2', role: 'Tech Lead', name: 'Amir Parsa' }
        ],
        members: [{ id: 'od3', name: 'Nilesh Jagtap', resource: 'Nitor', group: 'Dev', title: 'Oracle DBA' },]
    },

    // =====================================================
    // 13. SALESFORCE TEAM
    // =====================================================
    {
        id: 'salesforce',
        name: 'Salesforce Team',
        leads: [
            { id: 'sf1', role: 'Product Manager', name: 'Vicki Knauf' },
            { id: 'sf2', role: 'Product Owner', name: 'Chris Jones' },
            { id: 'sf3', role: 'Tech Lead', name: 'Clinton Meyer' }
        ],
        members: [
            { id: 'sf4', name: 'Mukul Chaudhary', resource: 'Vendor', group: 'Dev' },
            { id: 'sf5', name: 'Ashu Garg', resource: 'Vendor', group: 'Dev' },
            { id: 'sf6', name: 'Aashna Tyagi', resource: 'Vendor', group: 'Dev' },
            { id: 'sf8', name: 'Sonia Thakur', resource: 'Vendor', group: 'QA' },
            { id: 'sf7', name: 'Suyash More', resource: 'Nitor', group: 'Dev' }
        ]
    },

    // =====================================================
    // 14. UI TEAM
    // =====================================================
    {
        id: 'ui-team',
        name: 'UI Marketing Team',
        leads: [
            { id: 'ui1', role: 'Product Manager', name: 'Thanh Nguyen' },
        ],
        members: [
            { id: 'ui3', name: 'Suprabha Patil', resource: 'Nitor', group: 'Web Dev' },
            { id: 'ui4', name: 'Danny Pouley', resource: 'Gordian', group: 'Web Dev' },
            {
                id: 'ui5',
                name: 'Chris Nelson',
                resource: 'Gordian',
                group: 'Dev',
                title: 'Digital Marketing Specialist'
            }
        ]
    },

    // =====================================================
    // 15. VFA
    // =====================================================
    {
        id: 'vfa',
        name: 'VFA',
        leads: [
            { id: 'vfa1', role: 'Product Manager', name: 'Nair Anju' },
            { id: 'vfa2', role: 'Product Owner', name: 'Guda Sandhya' },
            { id: 'vfa3', role: 'Tech Lead', name: 'Kurapati Naresh' },
            { id: 'vfa4', role: 'QA Lead', name: 'Parameshwar Balakrishna' }
        ],
        members: [
            { id: 'vfa5', name: 'Warale Kaveri', resource: 'Nitor', group: 'Dev' },
            { id: 'vfa6', name: 'Chauhan Mukul', resource: 'InApp', group: 'Dev' },
            { id: 'vfa7', name: 'Babu Sneha', resource: 'InApp', group: 'Dev' },
            { id: 'vfa8', name: 'Jain Purvi', resource: 'Gordian - Canada', group: 'Dev' },
            { id: 'vfa9', name: 'Chand Krishan', resource: 'Gordian', group: 'Dev' },
            { id: 'vfa10', name: 'Yelugoti Gowri', resource: 'Gordian', group: 'Dev' },
            { id: 'vfa11', name: 'Kurapati Naresh', resource: 'Gordian', group: 'Dev' },
            {
                id: 'vfa12',
                name: 'Parameshwar Balakrishna',
                resource: 'Gordian',
                group: 'QA',
                title: 'QA Manager'
            },
            {
                id: 'vfa13',
                name: 'P N Akhil',
                resource: 'Gordian',
                group: 'QA',
                title: 'Release Manager'
            },
            {
                id: 'vfa14',
                name: 'Prakash Niraj',
                resource: 'Gordian',
                group: 'QA',
                title: 'Scrum Master'
            },
            { id: 'vfa15', name: 'Gowri Monica', resource: 'Gordian', group: 'QA' }
        ]
    },

    // =====================================================
    // 16. TEAM IDENTIFIERS + NEURONS
    // =====================================================
    {
        id: 'identifiers-neurons',
        name: 'Team Identifiers + Neurons',
        leads: [
            { id: 'in2', role: 'Product Manager', name: 'Considine Audrey' },
            { id: 'in3', role: 'Product Owner', name: 'Miragliya Mario' },
            { id: 'in1', role: 'Manager', name: 'Byars David' },
            { id: 'in4', role: 'Tech Lead', name: 'Kumar Senthil' },
            { id: 'in5', role: 'Tech Lead', name: 'Krishnan Maya' },
            { id: 'in6', role: 'QA Lead', name: 'Kadam Adarsh' }
        ],
        members: [
            { id: 'in7', name: 'Saurabh Kumbhare', resource: 'Nitor', group: 'Dev' },
            { id: 'in8', name: 'Adarsh Kadam', resource: 'Nitor', group: 'Dev' },
            { id: 'in9', name: 'R M Satheesh', resource: 'Vendor', group: 'Dev' },
            { id: 'in10', name: 'Nair Meenakshi', resource: 'Vendor', group: 'Dev' },
            { id: 'in11', name: 'M, Abhijit', resource: 'Vendor', group: 'Dev' },
        ]
    }

];

// export const INITIAL_TEAMS: Team[] = [

//   {
//     id: 'panda',
//     name: 'Panda',
//     leads: [
//       { id: 'p1', role: 'Product Manager', name: 'Satya kalyanappu' },
//       { id: 'p2', role: 'Product Owner', name: 'James Owens' },
//       { id: 'p3', role: 'Tech Lead', name: 'Vaibhav Khakare' },
//       { id: 'p4', role: 'QA Lead', name: 'Jitendra Mohntey' }
//     ],
//     members: [
//       { id: 'p5', name: 'Akshay Khairnar', resource: 'Nitor', group: 'Dev' },
//       { id: 'p6', name: 'Onkar Koli', resource: 'Unspecified', group: 'Dev' },
//       { id: 'p7', name: 'Sonali Ambule', resource: 'Unspecified', group: 'Dev' },
//       { id: 'p8', name: 'Rajas Bhide', resource: 'Unspecified', group: 'Dev' },
//       { id: 'p9', name: 'Vaibhav Khakare', resource: 'Gordian', group: 'Dev' },
//       { id: 'p10', name: 'Jitendra Mohntey', resource: 'UST', group: 'QA' },
//       { id: 'p11', name: 'Sharjul Mohidden', resource: 'Gordian', group: 'QA' }
//     ]
//   },
//   {
//     id: 'avenger',
//     name: 'Avenger',
//     leads: [
//       { id: 'a1', role: 'Product Manager', name: 'Satya Kalyanapu' },
//       { id: 'a2', role: 'Product Owner', name: 'James Owens' },
//       { id: 'a3', role: 'Tech Lead', name: 'Ashish Kumbhar' }
//     ],
//     members: [
//       { id: 'a4', name: 'Ajit Kulkarni', resource: 'Nitor', group: 'Dev' },
//       { id: 'a5', name: 'Ashish Kumbhar', resource: 'UST', group: 'Dev' },
//       { id: 'a6', name: 'Sudhir Kalikate', resource: 'Unspecified', group: 'Dev' },
//       { id: 'a7', name: 'Anupam B', resource: 'InApp', group: 'Dev' },
//       { id: 'a8', name: 'Liji Lalu', resource: 'Unspecified', group: 'Dev' },
//       { id: 'a9', name: 'Sapna Patil', resource: 'Nitor', group: 'QA' },
//       { id: 'a10', name: 'Ashwini Hallikeri', resource: 'Marlabs', group: 'QA' }
//     ]
//   }
// ];