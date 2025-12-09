import { render, fireEvent, screen, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { PostcardProvider } from "./PostcardContext";
import { CreatePage } from "./pages/CreatePage";
import { PreviewPage } from "./pages/PreviewPage";
import { HomePage } from "./pages/HomePage";
import { LibraryPage } from "./pages/LibraryPage";
import { PostcardPage } from "./pages/PostcardPage";
import '@testing-library/jest-dom';

// **At least 10 tests**

const mockContextDefaults = {
  draft: {
    frame: 'frame1',
    photo: 'photo1',
    color: '#ffffff',
    recipient: '',
    sender: '',
  },
  library: [],
  frames: [
    { id: 'frame1', label: 'Stamp' },
    { id: 'frame2', label: 'Scallop' }
  ],
  photos: [
    { id: 'photo1', label: 'Photo 1' },
    { id: 'photo2', label: 'Photo 2' }
  ],
  colors: [{ id: 'c1', hex: '#ffffff' }],
  isLoading: false,
  error: null,
  saveDraft: jest.fn(),
  savePostcard: jest.fn(),
  updatePostcard: jest.fn(),
};

jest.mock('./PostcardContext', () => {
  const actual = jest.requireActual('./PostcardContext');
  return {
    ...actual,
    usePostcards: () => mockContextDefaults,
  };
});

jest.mock('./components/Postcard', () => ({
  Postcard: ({ frame, photo }) => (
    <div data-testid="postcard-mock">
      <span data-testid={`frame-svg-${frame}`}>Frame: {frame}</span>
      <span data-testid={`photo-img-${photo}`}>Photo: {photo}</span>
    </div>
  )
}));

const renderPage = (component) =>
  render(
    <BrowserRouter>
        {component}
    </BrowserRouter>
  );

test("HomePage rendering and navigation buttons", () => {
  renderPage(<HomePage />);

  const createBtn = screen.getByTestId("create-postcard-btn");
  expect(createBtn).toHaveTextContent("Create a postcard");

  const libraryBtn = screen.getByTestId("view-library-btn");
  expect(libraryBtn).toHaveTextContent("View Library");
});

test("CreatePage rendering and frame selection interaction", () => {
  renderPage(<CreatePage />);

  expect(screen.getByTestId("frame-svg-frame1")).toBeInTheDocument();

  const frame2Btn = screen.getByTestId("frame-btn-frame2");
  fireEvent.click(frame2Btn);

  expect(screen.getByTestId("frame-svg-frame2")).toBeInTheDocument();
});

test("CreatePage photo selection interaction", () => {
  renderPage(<CreatePage />);

  expect(screen.getByTestId("photo-img-photo1")).toBeInTheDocument();

  const photo2Btn = screen.getByTestId("photo-btn-photo2");
  fireEvent.click(photo2Btn);

  expect(screen.getByTestId("photo-img-photo2")).toBeInTheDocument();
});

test("PreviewPage validation error when fields are empty", async () => {
  renderPage(<PreviewPage />);

  const saveBtn = screen.getByTestId("save-btn");
  fireEvent.click(saveBtn);

  await waitFor(() => {
      const recipientError = screen.getByTestId("error-recipient");
      expect(recipientError).toHaveTextContent("Recipient name is required");

      const senderError = screen.getByTestId("error-sender");
      expect(senderError).toHaveTextContent("Your name is required");
  });
});

test("PreviewPage successful input clears errors", async () => {
  renderPage(<PreviewPage />);

  const saveBtn = screen.getByTestId("save-btn");
  fireEvent.click(saveBtn);

  expect(screen.getByTestId("error-recipient")).toBeInTheDocument();

  const recipientInput = screen.getByTestId("recipient-input");
  fireEvent.change(recipientInput, { target: { value: "Grandma" } });

  await waitFor(() => {
      expect(screen.queryByTestId("error-recipient")).not.toBeInTheDocument();
  });

  expect(screen.getByTestId("error-sender")).toBeInTheDocument();
});

test("LibraryPage empty state rendering", () => {
    renderPage(<LibraryPage />);
    
    expect(screen.getByTestId("empty-library-msg")).toHaveTextContent("No postcards yet.");
});

test("CreatePage color menu interaction", () => {
  renderPage(<CreatePage />);
  
  const colorBtn = screen.getByText("Color");
  fireEvent.click(colorBtn);
  
  const swatch = screen.getByLabelText(/Select color #/i);
  expect(swatch).toBeInTheDocument();
});

test("PreviewPage privacy checkbox interaction", () => {
  renderPage(<PreviewPage />);
  
  const checkbox = screen.getByLabelText(/Keep it private/i);
  expect(checkbox).toBeInTheDocument();
  expect(checkbox).not.toBeChecked();
  
  fireEvent.click(checkbox);
  expect(checkbox).toBeChecked();
});

test("PreviewPage has Back to Edit button", () => {
  renderPage(<PreviewPage />);
  
  const backBtn = screen.getByText(/Back to Edit/i);
  expect(backBtn).toBeInTheDocument();
});

test("PostcardPage handles not found state", () => {
    renderPage(<PostcardPage />);
    
    expect(screen.getByText(/Postcard not found/i)).toBeInTheDocument();
});
