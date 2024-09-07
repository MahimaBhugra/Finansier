import {useMemo} from 'react'
import DashBoardBox from '../../components/dashboardbox'
import { useGetKpisQuery } from '../../state/api'
import { ResponsiveContainer,AreaChart,XAxis,YAxis,Tooltip,Area, Line, CartesianGrid, Legend, LineChart, Bar, BarChart} from 'recharts';

import { useTheme } from "@mui/material";
import BoxHeader from '../../components/BoxHeader';





  const Row1 = () => {
    const { palette } = useTheme();
    const { data } = useGetKpisQuery();
  
   
  
    const revenueExpenses = useMemo(() => {
      return (
        data &&
        data[0].monthlyData.map(({ month, revenue, expenses }) => {
          return {
            name: month.substring(0, 3),
            revenue: revenue,
            expenses: expenses,
          };
        })
      );
    }, [data]);
    const revenue = useMemo(() => {
      return (
        data &&
        data[0].monthlyData.map(({ month, revenue}) => {
          return {
            name: month.substring(0, 3),
            revenue: revenue,
          
          };
        })
      );
    }, [data]);

    const revenueProfit = useMemo(() => {
      return (
        data &&
        data[0].monthlyData.map(({ month, revenue, expenses }) => {
          return {
            name: month.substring(0, 3),
            revenue: revenue,
            profit: (revenue-expenses).toFixed(2),
          };
        })
      );
    }, [data]);
  return (
   <>
    <DashBoardBox gridArea="a">
      <BoxHeader 
      title="Revenue and Expenses"
      subtitle="top line represents Revenue,bottom line represents Expenses"
      sideText="+4%"
     
      />
    <ResponsiveContainer width="100%" height="100%" maxHeight={250}>

        <AreaChart
          width={500}
          height={400}
          data={revenueExpenses}
          margin={{
            top: 15,
            right: 25,
            left: -10,
            bottom: 10,
          }}
        >
          <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor={palette.primary[300]}
                  stopOpacity={0.5}
                />
                <stop
                  offset="95%"
                  stopColor={palette.primary[300]}
                  stopOpacity={0}
                />
              </linearGradient>
              <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor={palette.primary[300]}
                  stopOpacity={0.5}
                />
                <stop
                  offset="95%"
                  stopColor={palette.primary[300]}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
          <XAxis dataKey="name" tickLine={false} style={{fontSize:"10px"}}/>
          <YAxis tickLine={false} style={{fontSize:"10px"}} axisLine={{strokeWidth:"0"}} domain={[8000,23000]}/>
          <Tooltip />
          <Area type="monotone" dataKey="revenue" dot={true} stroke={palette.primary.main} fillOpacity={1} fill="url(#colorRevenue)" />
          <Area type="monotone" dataKey="expenses" dot={true} stroke={palette.primary.main} fillOpacity={1} fill="url(#colorExpenses)" />
        </AreaChart>
      </ResponsiveContainer>
    </DashBoardBox>




   <DashBoardBox gridArea="b">
   <BoxHeader 
      title="Profit and Revenue"
      subtitle="top line represents Revenue,bottom line represents Expenses"
      sideText="+4%"
     
      />
    <ResponsiveContainer width="100%" height="100%" maxHeight={250}>

        <LineChart
          data={revenueProfit}
          margin={{
            top: 20,
            right: 0,
            left: -10,
            bottom: 8,
          }}
        >
        <CartesianGrid vertical={false} stroke={palette.grey[800]}/>
          <XAxis dataKey="name" tickLine={false} style={{fontSize:"10px"}}/>
          <YAxis tickLine={false} style={{fontSize:"10px"}} axisLine={false} yAxisId="left"/>
          <YAxis tickLine={false} style={{fontSize:"10px"}} axisLine={false} yAxisId="right" orientation="right"/>
          <Tooltip />
          <Legend height={20} wrapperStyle={{
            margin:'0 0 10px 0'
          }}/>
          <Line yAxisId="left" type="monotone" dataKey="profit" stroke={palette.tertiary[500]} />
          <Line yAxisId="right" type="monotone" dataKey="revenue" stroke={palette.primary.main}/>
        </LineChart>
      </ResponsiveContainer>
   </DashBoardBox>
   <DashBoardBox gridArea="c">
   <ResponsiveContainer width="100%" height="100%" maxHeight={200}>
   <BoxHeader 
      title="Revenue month by month"
      subtitle="Graph representing the Revenue Month by month"
      sideText="+4%"
     
      />
        <BarChart
          width={500}
          height={300}
          data={revenue}
          margin={{
            top: 17,
            right: 15,
            left: -5,
            bottom: 25,
          }}
        > 
        <defs>
        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
        <stop
          offset="5%"
          stopColor={palette.primary[300]}
          stopOpacity={0.8}
        />
        <stop
          offset="95%"
          stopColor={palette.primary[300]}
          stopOpacity={0}
        />
      </linearGradient>
      </defs>
          <CartesianGrid vertical={false} stroke={palette.grey[800]} />
          <XAxis dataKey="name" axisLine={false} tickLine={false} style={{fontSize:"10px"}}/>
          <YAxis axisLine={false} tickLine={false} style={{fontSize:"10px"}} />
          <Tooltip />
          <Bar dataKey="revenue" fill="url(#colorRevenue)"/>
        
        </BarChart>
      </ResponsiveContainer>
   </DashBoardBox>
   
   
   </>
  )
}

export default Row1