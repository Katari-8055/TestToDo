import { NextResponse } from "next/server";

export const sendResponse = (data: any, status = 200) => {
  return NextResponse.json(data, { status });
};
