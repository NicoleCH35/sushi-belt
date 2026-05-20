const BeltAction = ({
  header,
  children,
}: {
  header: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="bg-light-navy rounded-md p-2">
      <p className="text-coral font-medium">{header}</p>
      {children}
    </div>
  );
};

export default BeltAction;
