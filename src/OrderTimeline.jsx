
import React from "react";

import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot
} from "@mui/lab";

import { Typography } from "@mui/material";

const OrderTimeline = ({ order }) => {

  const steps = [
    {
      title: "Order Placed",
      date: order[" orderDate"],
      time: order.ordertime
    },
    {
      title: "Confirmed",
      date: order[" orderDate"],
      time: order.ordertime
    },
    {
      title: "Shipped",
      date: order["shiped Date "],
      time: order["shiped time"]
    },
    {
      title: "Delivered",
      date: order["deliver date"],
      time: order["transed time"]
    }
  ];

  const statusMap = {
    confirmed: 1,
    shipped: 2,
    delivered: 3
  };

  const activeStep =
    statusMap[order.orderStatus?.toLowerCase()] ?? -1;

  return (
    <Timeline position="right">

      {steps.map((step, index) => (

        <TimelineItem key={step.title}>

          <TimelineSeparator>

            <TimelineDot
              color={index <= activeStep ? "success" : "grey"}
            />

            {index !== steps.length - 1 && (
              <TimelineConnector />
            )}

          </TimelineSeparator>

          <TimelineContent>

            <Typography fontWeight="bold">
              {step.title}
            </Typography>

            <Typography variant="body2">
              {step.date || "Pending"}
            </Typography>

            <Typography variant="caption">
              {step.time || ""}
            </Typography>

          </TimelineContent>

        </TimelineItem>

      ))}

    </Timeline>
  );
};

export default OrderTimeline;
