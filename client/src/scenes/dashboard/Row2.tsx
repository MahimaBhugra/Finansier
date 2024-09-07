
import { Box, Typography, useTheme } from '@mui/material';
import BoxHeader from '../../components/BoxHeader';
import DashBoardBox from '../../components/dashboardbox'
import { useGetKpisQuery, useGetProductsQuery } from '../../state/api'
import { ResponsiveContainer, XAxis, YAxis, Tooltip, Line, CartesianGrid, LineChart, PieChart, Pie, Cell, ScatterChart, Scatter, ZAxis, } from 'recharts';
import { useMemo } from 'react';
import Flexbetween from '../../components/Flexbetween';

const pieData = [
  { name: "Group A", value: 600 },
  { name: "Group B", value: 400 },
];

const Row2 = () => {
  const { palette } = useTheme();

  const { data: Operationaldata } = useGetKpisQuery();
  const { data: productData } = useGetProductsQuery();
  const pieColors = [palette.primary[800], palette.primary[300]]

  
  const ProductExpenseData = useMemo(() => {
    return (
      productData &&
      productData.map(({ _id, price, expense }) => {
        return {
          id: _id,
          price: price,
          expense: expense,
        };
      })
    );
  }, [productData]);

  const OperationalExpenses = useMemo(() => {
    return (
      Operationaldata &&
      Operationaldata[0].monthlyData.map(({ month, operationalExpenses, nonOperationalExpenses }) => {
        return {
          name: month.substring(0, 3),
          "Operational Expenses": operationalExpenses,
          "Non-Operational Expenses": nonOperationalExpenses

        };
      })
    );
  }, [Operationaldata]);




  return (
    <>
      <DashBoardBox gridArea="d">
        <BoxHeader
          title="Operational Vs Non-Operational expenses"
          sideText="+4%"

        />
        <ResponsiveContainer maxHeight={180}>

          <LineChart
            data={OperationalExpenses}
            margin={{
              top: 20,
              right: 0,
              left: -10,
              bottom: 10,
            }}
          >
            <CartesianGrid vertical={false} stroke={palette.grey[800]} />
            <XAxis dataKey="name" tickLine={false} style={{ fontSize: "10px" }} />
            <YAxis tickLine={false} style={{ fontSize: "10px" }} axisLine={false} yAxisId="left" orientation="left" />
            <YAxis tickLine={false} style={{ fontSize: "10px" }} axisLine={false} yAxisId="right" orientation="right" />
            <Tooltip />

            <Line yAxisId="left" type="monotone" dataKey="Non-Operational Expenses" stroke={palette.tertiary[500]} />
            <Line yAxisId="right" type="monotone" dataKey="Operational Expenses" stroke={palette.primary.main} />
          </LineChart>
        </ResponsiveContainer>
      </DashBoardBox>







      <DashBoardBox gridArea="e">
        <BoxHeader title="Campaigns and Targets" sideText="+4%" />
        <Flexbetween mt="0.25rem" gap="1.5rem" pr="1rem">
          <PieChart
            width={110}
            height={100}
            margin={{
              top: 0,
              right: 0,
              left: -10,
              bottom: 0,
            }}
          >
            <Pie
              stroke="none"
              data={pieData}
              innerRadius={18}
              outerRadius={38}
              paddingAngle={2}
              dataKey="value"
            >
              {pieData.map((_entry,index) => (
                <Cell key={`cell-${index}`} fill={pieColors[index]} />
              ))}
            </Pie>

          </PieChart>
          <Box ml="-0.7rem" flexBasis="40%" textAlign="center">
            <Typography variant="h5">Target Sales</Typography>
            <Typography m="0.3rem 0" variant="h3" color={palette.primary[300]}>
              83
            </Typography>
            <Typography variant="h6">
              Finance goals of the campaign that is desired
            </Typography>
          </Box>
          <Box flexBasis="40%">
            <Typography variant="h5">Losses in Revenue</Typography>
            <Typography variant="h6">Losses are down 25%</Typography>
            <Typography mt="0.4rem" variant="h5">
              Profit Margins
            </Typography>
            <Typography variant="h6">
              Margins are up by 30% from last month.
            </Typography>
          </Box>
        </Flexbetween>
      </DashBoardBox>



      <DashBoardBox gridArea="f">
        <BoxHeader title="Product Prices Vs Expense" sideText="+4%" />
        <ResponsiveContainer width="100%" height="100%" maxHeight={180}>
          <ScatterChart
            margin={{
              top: 20,
              right: 10,
              bottom:-10,
              left: -20,
            }}
          >
           <CartesianGrid stroke={palette.grey[800]}/>
            <XAxis
              type="number"
              dataKey="price"
              name="price"
              axisLine={false}
              tickLine={false}
              style={{ fontSize: "10px" }}
              tickFormatter={(v) => `$${v}`}
              domain={[0,210]}
              
              
             
            />
            <YAxis
              type="number"
              dataKey="expense"
              name="expense"
              axisLine={false}
              tickLine={false}
              style={{ fontSize: "10px" }}
              tickFormatter={(v) => `$${v}`}
             
              
            />

            <ZAxis type="number" range={[15]} />
            <Tooltip formatter={(v) => `$${v}`} />
            <Scatter name="ProductExpenseRatio" data={ProductExpenseData} fill={palette.tertiary[500]} />
          </ScatterChart>
        </ResponsiveContainer>
      </DashBoardBox>
    </>
  )
}

export default Row2